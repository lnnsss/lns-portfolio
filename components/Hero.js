"use client";

import { useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import styles from "./Hero.module.css";

const { props: starImage } = getImageProps({
  src: "/heroStar.webp", alt: "", width: 1456, height: 1456,
  sizes: "(max-width: 847px) 46vw, (max-width: 900px) 390px, (max-width: 1600px) 35vw, 560px",
  quality: 65
});

const rotatingWords = [
  ["идей", "var(--hover-1)"],
  ["проектов", "var(--hover-2)"],
  ["мечтаний", "var(--hover-5)"],
  ["целей", "var(--hover-3)"],
  ["креативов", "var(--hover-4)"],
  ["амбиций", "var(--hover-1)"],
  ["смыслов", "var(--hover-2)"]
];

export default function Hero() {
  const heroRef = useRef(null);
  const starRef = useRef(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0.12, y: 0.08 });
  const dragRef = useRef(null);
  function moveStar(next) {
    positionRef.current = next;
    starRef.current.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
  }

  useEffect(() => {
    let frame;
    let previous = performance.now();

    function getBounds() {
      const hero = heroRef.current;
      const star = starRef.current;
      if (!hero || !star) return null;

      const heroRect = hero.getBoundingClientRect();
      const starSize = star.offsetWidth || 360;

      return {
        minX: 0,
        minY: 0,
        maxX: Math.max(0, heroRect.width - starSize),
        maxY: Math.max(0, heroRect.height - starSize)
      };
    }

    function clampPosition(position, bounds) {
      return {
        x: Math.min(bounds.maxX, Math.max(bounds.minX, position.x)),
        y: Math.min(bounds.maxY, Math.max(bounds.minY, position.y))
      };
    }

    function placeStar() {
      const bounds = getBounds();
      const hero = heroRef.current;
      if (!bounds || !hero) return;

      const next = clampPosition(
        {
          x: hero.clientWidth * 0.64,
          y: hero.clientHeight * 0.06
        },
        bounds
      );

      moveStar(next);
    }

    let bounds = getBounds();
    const motion = window.matchMedia("(min-width: 561px) and (prefers-reduced-motion: no-preference)");

    function tick(now) {
      const delta = Math.min(34, now - previous);
      previous = now;

      if (!dragRef.current) {
        if (bounds) {
          const velocity = velocityRef.current;
          const next = {
            x: positionRef.current.x + velocity.x * delta,
            y: positionRef.current.y + velocity.y * delta
          };

          if (next.x <= bounds.minX || next.x >= bounds.maxX) {
            velocity.x *= -1;
            next.x = Math.min(bounds.maxX, Math.max(bounds.minX, next.x));
          }

          if (next.y <= bounds.minY || next.y >= bounds.maxY) {
            velocity.y *= -1;
            next.y = Math.min(bounds.maxY, Math.max(bounds.minY, next.y));
          }

          moveStar(next);
        }
      }

      frame = requestAnimationFrame(tick);
    }

    function handleResize() {
      bounds = getBounds();
      if (!bounds) return;
      const next = clampPosition(positionRef.current, bounds);
      moveStar(next);
    }

    function updateAnimation() {
      cancelAnimationFrame(frame);
      if (motion.matches) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    placeStar();
    window.addEventListener("resize", handleResize);
    motion.addEventListener("change", updateAnimation);
    updateAnimation();

    return () => {
      motion.removeEventListener("change", updateAnimation);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  function handleStarPointerDown(event) {
    const bounds = (() => {
      const hero = heroRef.current;
      const star = starRef.current;
      if (!hero || !star) return null;
      const heroRect = hero.getBoundingClientRect();
      const starSize = star.offsetWidth || 360;
      return {
        heroRect,
        minX: 0,
        minY: 0,
        maxX: Math.max(0, heroRect.width - starSize),
        maxY: Math.max(0, heroRect.height - starSize)
      };
    })();

    if (!bounds) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      offsetX: event.clientX - bounds.heroRect.left - positionRef.current.x,
      offsetY: event.clientY - bounds.heroRect.top - positionRef.current.y,
      lastX: event.clientX,
      lastY: event.clientY,
      lastTime: performance.now(),
      bounds
    };
  }

  function handleStarPointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const now = performance.now();
    const delta = Math.max(1, now - drag.lastTime);
    const next = {
      x: Math.min(drag.bounds.maxX, Math.max(drag.bounds.minX, event.clientX - drag.bounds.heroRect.left - drag.offsetX)),
      y: Math.min(drag.bounds.maxY, Math.max(drag.bounds.minY, event.clientY - drag.bounds.heroRect.top - drag.offsetY))
    };

    velocityRef.current = {
      x: ((event.clientX - drag.lastX) / delta) * 5,
      y: ((event.clientY - drag.lastY) / delta) * 5
    };

    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.lastTime = now;
    moveStar(next);
  }

  function handleStarPointerUp(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    event.currentTarget.releasePointerCapture(event.pointerId);
    const velocity = velocityRef.current;
    const fallbackX = velocity.x || 0.12;
    const fallbackY = velocity.y || 0.08;
    velocityRef.current = {
      x: Math.max(-0.34, Math.min(0.34, fallbackX)),
      y: Math.max(-0.28, Math.min(0.28, fallbackY))
    };
    dragRef.current = null;
  }

  return (
    <section id="top" className={styles.hero} ref={heroRef}>
      <div
        ref={starRef}
        className={styles.star}
        onPointerDown={handleStarPointerDown}
        onPointerMove={handleStarPointerMove}
        onPointerUp={handleStarPointerUp}
        onPointerCancel={handleStarPointerUp}
        aria-hidden="true"
      >
        <picture>
          <source media="(min-width: 561px)" srcSet={starImage.srcSet} sizes={starImage.sizes} />
          {/* The decorative star is hidden on smaller screens. */}
          <img src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" width={1456} height={1456} alt="" fetchPriority="high" />
        </picture>
      </div>
      <div className={styles.copy}>
        <h1 aria-label="Креатор для твоих идей, проектов, мечтаний, целей, креативов, амбиций и смыслов">
          <span className={styles.line}>
            <span>
              <span className={styles.heroWord}>Креатор</span>
              <span className={styles.heroWord}>для</span>
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.rotatingLine}>
              <span>твоих</span>
              <span className={styles.wordMask} aria-hidden="true">
                <span className={styles.wordStack}>
                  {[...rotatingWords, rotatingWords[0]].map(([word, color], index) => (
                    <span key={`${word}-${index}`} style={{ color }}>
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          </span>
        </h1>
      </div>
      <a
        className={styles.mobileAboutAnchor}
        href="#about"
        aria-label="Перейти к блоку обо мне"
      >
        <span />
      </a>
    </section>
  );
}
