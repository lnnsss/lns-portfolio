"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import SmartImage from "./SmartImage";
import styles from "./DesignCarousel.module.css";

export default function DesignCarousel({ items }) {
  const images = [...items, ...items, ...items];
  const railOffset = useMotionValue("0%");
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    let frame;
    let progress = 0;
    let previous = performance.now();

    function tick(now) {
      const delta = now - previous;
      previous = now;
      progress = (progress + delta * 0.000025) % 1;
      railOffset.set(`${-progress * 33.333}%`);
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [railOffset]);

  return (
    <section id="designs" className={styles.designs} aria-labelledby="designs-title">
      <div className={styles.copy}>
        <span className="section-kicker">Дизайн-архив</span>
        <h2 id="designs-title" className="section-title">То, что остаётся между кейсами</h2>
      </div>
      <div className={styles.viewport} aria-label="Карусель дизайн-работ">
        <motion.div className={styles.rail} style={{ x: railOffset }}>
          {images.map((project, index) => (
            <button
              key={`${project.id}-${index}`}
              className={styles.frame}
              style={{ "--accent": project.accent }}
              onClick={() => setActiveImage(project)}
            >
              <SmartImage src={project.image} alt={`${project.title} - дизайн-фрагмент`} width={680} height={500} sizes="(max-width: 435px) 78vw, (max-width: 620px) 340px, (max-width: 781px) 250px, (max-width: 1625px) 32vw, 520px" />
              <span>{project.title}</span>
            </button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeImage ? (
          <motion.div
            className={styles.imageOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
          >
            <button className={styles.close} aria-label="Закрыть просмотр изображения">
              Закрыть
            </button>
            <motion.div
              className={styles.imageModal}
              initial={{ scale: 0.96, y: 22 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 16 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <SmartImage src={activeImage.image} alt={activeImage.title} width={1600} height={1100} unoptimized loading="eager" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
