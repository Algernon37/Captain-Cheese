import { useEffect, useRef, useState } from "react";
import style from "./style/SliderComponent.module.sass";
import { useTranslation } from "react-i18next";

const HERO_VERSIONS = import.meta.env.HERO_VERSIONS; // made in vite.config.js

const IMAGES = [
  "slide1.webp",
  "slide2.webp",
  "slide3.webp",
  "slide4.webp",
  "slide5.webp",
].map((file) => `/images/hero/${file}?v=${HERO_VERSIONS[file]}`);

const INTERVAL_MS = 6500;
const LOAD_AHEAD_MS = 3000; // the next photo starts loading this long before its turn
const MAX_WAIT_MS = 12000; // on a very slow connection, move on after this

export default function SliderComponent() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  // How many photos are on the page so far; each one is downloaded only once
  const [loadedCount, setLoadedCount] = useState(1);
  const slideRefs = useRef([]);
  const nextIndex = (index + 1) % IMAGES.length;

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

    let cancelled = false;

    const loadTimer = setTimeout(
      () => setLoadedCount((count) => Math.max(count, nextIndex + 1)),
      INTERVAL_MS - LOAD_AHEAD_MS
    );

    const slideTimer = setTimeout(async () => {
      const ready = slideRefs.current[nextIndex]?.decode?.().catch(() => {});
      const maxWait = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS));
      await Promise.race([ready, maxWait]);
      if (!cancelled) setIndex(nextIndex);
    }, INTERVAL_MS);

    return () => {
      cancelled = true;
      clearTimeout(loadTimer);
      clearTimeout(slideTimer);
    };
  }, [index, nextIndex]);

  return (
    <section className={style.hero} aria-label="Featured photos">
      {IMAGES.slice(0, loadedCount).map((src, i) => {
        const isActive = i === index;
        const isNext = i === nextIndex;
        return (
          <img
            key={src}
            ref={(el) => { slideRefs.current[i] = el; }}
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
