import { useEffect, useRef, useState, useMemo } from "react";
import style from "./style/SliderComponent.module.sass";
import { useTranslation } from "react-i18next";

const IMAGES = [
  "/images/hero/slide1.webp",
  "/images/hero/slide2.webp",
  "/images/hero/slide3.webp",
  "/images/hero/slide4.webp",
  "/images/hero/slide5.webp",
];

const INTERVAL_MS = 6500;

export default function SliderComponent() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const abortRef = useRef(null);
  const nextIndex = useMemo(() => (index + 1) % IMAGES.length, [index]);

  useEffect(() => {
    let done = false;
    const fire = () => {
      if (done) return;
      done = true;
      dispatchEvent(new Event("hero:ready"));
    };

    const img = new Image();
    img.decoding = "async";
    if ("fetchPriority" in img) img.fetchPriority = "high";
    img.src = IMAGES[0];

    (img.decode ? img.decode() : Promise.resolve())
      .then(fire)
      .catch(fire);
    img.onload = fire;
    img.onerror = fire;

    return () => {
      done = true;
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const tick = async () => {
      const imgEl = new Image();
      imgEl.decoding = "async";
      if ("fetchPriority" in imgEl) imgEl.fetchPriority = "low";
      imgEl.src = `${IMAGES[nextIndex]}?v=${Date.now()}`;

      const ac = new AbortController();
      abortRef.current?.abort();
      abortRef.current = ac;

      try {
        const decodePromise = imgEl.decode ? imgEl.decode() : Promise.resolve();
        const onloadPromise = new Promise((resolve) => (imgEl.onload = resolve));
        const onerrorPromise = new Promise((_, reject) => (imgEl.onerror = reject));
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("image timeout")), 12000)
        );

        await Promise.race([decodePromise, onloadPromise, onerrorPromise, timeoutPromise]);
      } catch {
      } finally {
        if (!ac.signal.aborted) setIndex(nextIndex);
      }
    };

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(tick, INTERVAL_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      abortRef.current?.abort();
    };
  }, [index, nextIndex]);

  return (
    <section className={style.hero} aria-label="Featured photos">
      {IMAGES.map((src, i) => {
        const isActive = i === index;
        const isNext = i === nextIndex;
        return (
          <img
            key={src}
            src={src}
            alt=""
            aria-hidden={!isActive && !isNext}
            width={1920}
            height={1080}
            className={[
              style.slide,
              isActive ? style.isActive : "",
              isNext ? style.isFadingIn : "",
            ].join(" ")}
            decoding="async"
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            draggable="false"
          />
        );
      })}

      <div className={style.vignette} aria-hidden="true" />

      <div className={style.content}>
        <div className={style.heroBlock}>
          <h1 className={style.title}>
            <img
              src="/images/captain-cheese-logo.svg"
              alt="Captain Cheese"
              width={983}
              height={225}
              className={style.logo}
              draggable="false"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </h1>
          <p className={style.subtitle}>{t("hero.subtitle")}</p>
        </div>
        <p className={style.subtitle}>{t("hero.subtitle2")}</p>
      </div>
    </section>
  );
}
