import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import style from "./style/carousel.module.sass";
import ModalCheeseWindow from "../ModalCheeseWindow/ModalCheeseWindow";
import onEnterOrSpace from "../../utils/onEnterOrSpace";
import localized from "../../utils/localized";
import cheeseData from "../../json/cheeses.json";

// Carousel order: cheese, jam, cheese, jam...
// Cheeses are "1-" photos, jams are "3-" photos. If one list is longer, extra items go at the end.
const cheeses = cheeseData.filter((c) => (c.image || "").startsWith("1-"));
const jams = cheeseData.filter((c) => (c.image || "").startsWith("3-"));
const others = cheeseData.filter((c) => !cheeses.includes(c) && !jams.includes(c));
const carouselItems = [];
for (let i = 0; i < Math.max(cheeses.length, jams.length); i++) {
  if (cheeses[i]) carouselItems.push(cheeses[i]);
  if (jams[i]) carouselItems.push(jams[i]);
}
carouselItems.push(...others);

const images = import.meta.glob(
  "../../assets/all/*.{png,jpg,jpeg,JPG,PNG,webp,avif}",
  { eager: true, query: "?url", import: "default" }
);

const IMAGE_MAP = Object.fromEntries(
  Object.entries(images).map(([key, url]) => {
    const fileName = key.split("/").pop()?.toLowerCase() ?? "";
    return [fileName, url];
  })
);

// `duplicate`: this row repeats products already shown, so keyboard and
// screen reader users skip it (mouse and touch work as usual)
const Carousel = ({ direction, duplicate = false }) => {
  const carouselRef = useRef(null);

  const rafIdRef = useRef(0);
  const xRef = useRef(0);               
  const speedRef = useRef(0.3);        
  const pausedRef = useRef(false);      
  const halfRef = useRef(0);            
  const readyRef = useRef(false);       

  const [selectedCheese, setSelectedCheese] = useState(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language;

  useEffect(() => {
    pausedRef.current = isInteracting || !!selectedCheese || !readyRef.current;
  }, [isInteracting, selectedCheese]);

  useEffect(() => {
    const base = Math.abs(speedRef.current) || 0.12;
    speedRef.current = direction === "left" ? -base : base;
  }, [direction]);

  const resolveImageSrc = useCallback((fileName) => {
    const name = (fileName || "").split("/").pop()?.toLowerCase();
    const url = IMAGE_MAP[name];
    if (!url) console.warn("[Carousel] image not found:", name);
    return url || "";
  }, []);

  const closeModal = useCallback(() => {
    setSelectedCheese(null);
    setIsInteracting(false);
    const c = carouselRef.current;
    if (c) xRef.current = c.scrollLeft; 
  }, []);

  const handleImageClick = useCallback(
    (cheese) => {
      const src = resolveImageSrc(cheese.image);
      setSelectedCheese({
        ...cheese,
        image: src,
        title: localized(cheese, "title", lang),
        description: localized(cheese, "description", lang),
      });
    },
    [lang, resolveImageSrc]
  );

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    el.style.scrollBehavior = "auto";

    const calcHalf = () => {
      halfRef.current = (el.scrollWidth / 2) | 0;
    };
    calcHalf();

    const animate = () => {
      
      rafIdRef.current = requestAnimationFrame(animate);

      if (pausedRef.current) return;

      xRef.current += speedRef.current;

      const half = halfRef.current;
      if (xRef.current >= half) xRef.current = 0;
      else if (xRef.current <= 0) xRef.current = half;

      el.scrollLeft = xRef.current;
    };

    const onResize = () => {
      calcHalf();
      xRef.current = el.scrollLeft;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const preload = async () => {
      try {
        const firstUrls = carouselItems.slice(0, 4).map((c) => resolveImageSrc(c.image));
        await Promise.all(
          firstUrls.map((src) => {
            if (!src) return Promise.resolve();
            const img = new Image();
            img.src = src;
            img.decoding = "async";
            return img.decode().catch(() => void 0);
          })
        );
      } catch {}
      finally {
        readyRef.current = true;
        pausedRef.current = false;
      }
    };

    preload();
    rafIdRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "visible") {
        const el = carouselRef.current;
        if (el) xRef.current = el.scrollLeft;
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const renderImages = useMemo(
    () =>
      [...carouselItems, ...carouselItems].map((cheese, i) => {
        const src = resolveImageSrc(cheese.image);
        const isFirstRow = i < carouselItems.length;
        const openProduct = () => handleImageClick(cheese);
        const accessProps =
          isFirstRow && !duplicate
            ? {
                alt: localized(cheese, "title", lang),
                role: "button",
                tabIndex: 0,
                onKeyDown: onEnterOrSpace(openProduct),
                // hold the row still while a product is selected with the keyboard
                onFocus: (e) => {
                  const el = e.currentTarget;
                  if (el.matches(":focus-visible") && !("quietFocus" in el.dataset)) setIsInteracting(true);
                },
                onBlur: () => {
                  xRef.current = carouselRef.current?.scrollLeft ?? xRef.current;
                  setIsInteracting(false);
                },
              }
            : { alt: "", "aria-hidden": true };
        return (
          <div className={style.card} key={`${cheese.name}-${i}`}>
            <img
              src={src}
              {...accessProps}
              className={style.carouselImage}
              onClick={openProduct}
              draggable="false"
              decoding="async"
              loading={isFirstRow ? "eager" : "lazy"}
            />
            {/* Cheeses only: the jars already show their name on the label */}
            {cheeses.includes(cheese) && (
              <span className={style.cardTitle} aria-hidden="true">
                {localized(cheese, "title", lang)}
              </span>
            )}
          </div>
        );
      }),
    [lang, duplicate, handleImageClick, resolveImageSrc]
  );

  return (
    <div
      className={style.carouselContainer}
      ref={carouselRef}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onPointerDown={() => setIsInteracting(true)}
      onPointerUp={() => setIsInteracting(false)}
      onPointerCancel={() => setIsInteracting(false)}
      onTouchStart={() => setIsInteracting(true)}
      onTouchEnd={() => setIsInteracting(false)}
    >
      <div className={style.carouselContent}>{renderImages}</div>

      {selectedCheese && (
        <ModalCheeseWindow
          closeModal={closeModal}
          selectedCheese={selectedCheese}
        />
      )}
    </div>
  );
};

export default Carousel;


