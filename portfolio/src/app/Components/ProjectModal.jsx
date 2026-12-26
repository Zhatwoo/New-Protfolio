'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const previousActive = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (previousActive instanceof HTMLElement) previousActive.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-6"
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-modal-${project.id}`}
            initial={{ y: 30, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto bg-surface border border-line-strong"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 bg-bg/80 border border-line-strong text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] bg-bg overflow-hidden border-b border-line">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 eyebrow !text-[10px] mb-4">
                <span className="text-accent">{String(project.id).padStart(2, '0')}</span>
                <span>{project.type}</span>
                <span className="w-1 h-1 rounded-full bg-line-strong" />
                <span>{project.year}</span>
                <span className="w-1 h-1 rounded-full bg-line-strong" />
                <span>{project.role}</span>
              </div>

              <h2
                id={`project-modal-${project.id}`}
                className="display-xl text-4xl sm:text-5xl text-ink mb-5"
              >
                {project.title}
              </h2>

              <p className="text-base leading-relaxed text-soft mb-7">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-9">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 border border-line font-mono text-[10px] uppercase tracking-[0.14em] text-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-line">
                {project.liveDemo && project.liveDemo !== '#' && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Visit live site
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.github && project.github !== '#' && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <Github className="w-4 h-4" />
                    Source
                  </a>
                )}
                {(!project.liveDemo || project.liveDemo === '#') &&
                  (!project.github || project.github === '#') && (
                    <p className="text-sm text-muted">
                      Private / internal project — walkthrough available on request.
                    </p>
                  )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
