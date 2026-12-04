"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SmartImage from "./SmartImage";
import styles from "./ProjectModal.module.css";

const VIDEO_URL_PATTERN = /\.(mp4|webm|mov|m4v|ogv)(?:$|[?#])/i;

function isVideoUrl(src) {
  return typeof src === "string" && VIDEO_URL_PATTERN.test(src);
}

function GalleryMedia({ src, projectTitle, index, onOpen }) {
  if (isVideoUrl(src)) {
    return (
      <div className={`${styles.galleryItem} ${styles.galleryVideo}`}>
        <video controls playsInline preload="none" aria-label={`${projectTitle} — видео ${index + 1}`}>
          <source src={src} />
          Ваш браузер не поддерживает видео.
        </video>
      </div>
    );
  }

  return (
    <button className={styles.galleryItem} onClick={() => onOpen(src)}>
      <SmartImage src={src} alt={`${projectTitle} — изображение ${index + 1}`} width={1200} height={900} sizes="(max-width: 760px) 94vw, 33vw" />
    </button>
  );
}

export default function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!project) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        if (activeImage) setActiveImage(null);
        else onClose();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, project, onClose]);

  useEffect(() => {
    setActiveImage(null);
  }, [project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.article
            className={styles.modal}
            initial={{ y: "8%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "5%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${project.id}-title`}
          >
            <button className={styles.close} onClick={onClose} aria-label="Закрыть проект">
              Закрыть
            </button>

            <div className={styles.top}>
              <span className="section-kicker">{project.category} / {project.year}</span>
              <h2 id={`${project.id}-title`}>{project.title}</h2>
            </div>

            <div className={styles.caseIntro}>
              <button className={styles.heroImage} onClick={() => setActiveImage(project.image)}>
                <SmartImage src={project.image} alt={project.title} width={1000} height={1250} sizes="(max-width: 760px) 94vw, (max-width: 1120px) 45vw, 460px" priority />
              </button>
              <div className={styles.caseCopy}>
                <div className={styles.details}>
                  <p>{project.summary}</p>
                </div>
                <dl>
                  <div>
                    <dt>Роль</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>Инструменты</dt>
                    <dd>{project.technologies.join(" · ")}</dd>
                  </div>
                  {project.liveUrl ? (
                    <div>
                      <dt>Ссылка</dt>
                      <dd>
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          Открыть проект ↗
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </div>

            <div className={styles.gallery} aria-label="Галерея проекта">
              {project.gallery.map((media, index) => (
                <GalleryMedia
                  key={`${project.id}-${media}-${index}`}
                  src={media}
                  projectTitle={project.title}
                  index={index}
                  onOpen={setActiveImage}
                />
              ))}
            </div>
          </motion.article>

          <AnimatePresence>
            {activeImage ? (
              <motion.div
                className={styles.imageOverlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={(event) => {
                  event.stopPropagation();
                  setActiveImage(null);
                }}
              >
                <button className={styles.closeImage} aria-label="Закрыть просмотр изображения">
                  Закрыть
                </button>
                <motion.div
                  className={styles.imageModal}
                  initial={{ scale: 0.96, y: 18 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.97, y: 16 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SmartImage src={activeImage} alt={`${project.title} - крупный просмотр`} width={1500} height={1100} unoptimized loading="eager" />
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
