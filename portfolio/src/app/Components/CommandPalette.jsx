'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CornerDownLeft,
  FolderOpen,
  Github,
  Linkedin,
  Facebook,
  FileText,
  Mail,
  Search,
  User,
} from 'lucide-react';
import { projects } from '../data/projects';

const pageItems = [
  { id: 'page-home', title: 'Home', subtitle: 'Overview & selected work', href: '/', icon: FolderOpen, keywords: 'start index landing' },
  { id: 'page-work', title: 'Work archive', subtitle: `${projects.length} projects`, href: '/Projects', icon: FolderOpen, keywords: 'projects portfolio case studies' },
  { id: 'page-about', title: 'About', subtitle: 'Background, services & experience', href: '/AboutMe', icon: User, keywords: 'bio journey skills experience education' },
  { id: 'page-ojt', title: 'OJT journey', subtitle: 'Robotics internship log & hours', href: '/OJT', icon: FileText, keywords: 'internship robotics metanoia' },
  { id: 'page-resume', title: 'Résumé', subtitle: 'View or download the PDF', href: '/Resume', icon: FileText, keywords: 'cv curriculum vitae pdf download' },
  { id: 'page-contact', title: 'Contact', subtitle: 'Send a message', href: '/Contacts', icon: Mail, keywords: 'email talk hire message' },
];

const externalItems = [
  { id: 'ext-github', title: 'GitHub', subtitle: 'github.com/Zhatwoo', href: 'https://github.com/Zhatwoo', external: true, icon: Github, keywords: 'code repos source' },
  { id: 'ext-linkedin', title: 'LinkedIn', subtitle: 'Neo Dela Torre', href: 'https://www.linkedin.com/in/neo-dela-torre-a98a28396/', external: true, icon: Linkedin, keywords: 'work network' },
  { id: 'ext-facebook', title: 'Facebook', subtitle: 'Neo Dela Torre', href: 'https://www.facebook.com/neo.delatorre.12/', external: true, icon: Facebook, keywords: 'social' },
  { id: 'ext-email', title: 'Email Neo', subtitle: 'ndelatorre0525@gmail.com', href: 'mailto:ndelatorre0525@gmail.com', icon: Mail, keywords: 'mail contact' },
];

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const dialogRef = useRef(null);
  const previousActive = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  const projectItems = useMemo(
    () =>
      projects.map((project) => ({
        id: `project-${project.id}`,
        title: project.title,
        subtitle: `${project.type} · ${project.year}`,
        href: `/Projects?project=${project.id}`,
        icon: FolderOpen,
        keywords: `${project.title} ${project.type} ${project.tags.join(' ')} ${project.short}`,
      })),
    []
  );

  const groups = useMemo(
    () => [
      { label: 'Pages', items: pageItems },
      { label: 'Projects', items: projectItems },
      { label: 'Elsewhere', items: externalItems },
    ],
    [projectItems]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const flat = [];
    const grouped = groups
      .map((group) => {
        const items = group.items.filter((item) => {
          if (!q) return true;
          return `${item.title} ${item.subtitle} ${item.keywords ?? ''}`.toLowerCase().includes(q);
        });
        items.forEach((item) => flat.push(item));
        return { ...group, items };
      })
      .filter((group) => group.items.length > 0);
    return { grouped, flat };
  }, [groups, query]);

  // Clamp active index when results change
  const safeIndex = results.flat.length === 0 ? -1 : Math.min(activeIndex, results.flat.length - 1);
  const activeItem = safeIndex >= 0 ? results.flat[safeIndex] : null;

  const runItem = useCallback(
    (item) => {
      if (!item) return;
      setOpen(false);
      setQuery('');
      if (item.external) {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      } else if (item.href.startsWith('mailto:')) {
        window.location.href = item.href;
      } else {
        router.push(item.href);
      }
    },
    [router]
  );

  useEffect(() => {
    const onOpenRequest = () => setOpen(true);
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener('open-command-palette', onOpenRequest);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('open-command-palette', onOpenRequest);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Open/close lifecycle: scroll lock, focus handling, escape + tab trap
  useEffect(() => {
    if (!open) {
      if (previousActive.current instanceof HTMLElement) previousActive.current.focus();
      return undefined;
    }
    previousActive.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 40);

    const onDialogKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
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
      }
    };

    window.addEventListener('keydown', onDialogKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onDialogKeyDown);
    };
  }, [open, close]);

  // Arrow / enter navigation
  useEffect(() => {
    if (!open) return undefined;
    const onNavigate = (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((index) => (results.flat.length === 0 ? 0 : (index + 1) % results.flat.length));
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((index) =>
          results.flat.length === 0 ? 0 : (index - 1 + results.flat.length) % results.flat.length
        );
      }
      if (event.key === 'Enter' && activeItem) {
        event.preventDefault();
        runItem(activeItem);
      }
    };
    window.addEventListener('keydown', onNavigate);
    return () => window.removeEventListener('keydown', onNavigate);
  }, [open, results.flat.length, activeItem, runItem]);

  // Keep active item in view
  useEffect(() => {
    if (safeIndex < 0 || !listRef.current) return;
    const node = listRef.current.querySelector(`[data-index="${safeIndex}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [safeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/70 backdrop-blur-sm px-4 pt-[12vh] pb-6"
          onClick={close}
          role="presentation"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl border border-line-strong bg-surface shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Quick jump"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 sm:px-5">
              <Search className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to a page, project, or link…"
                className="w-full bg-transparent py-4 text-base text-ink placeholder:text-[#6f6b61] outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-results"
                aria-activedescendant={activeItem ? `command-item-${activeItem.id}` : undefined}
                aria-autocomplete="list"
                autoComplete="off"
                spellCheck="false"
              />
              <kbd className="hidden sm:inline-flex items-center border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted shrink-0">
                esc
              </kbd>
            </div>

            <div ref={listRef} id="command-results" role="listbox" className="max-h-[52vh] overflow-y-auto py-2">
              {results.grouped.length === 0 && (
                <div className="px-5 py-10 text-center">
                  <p className="text-sm text-soft">No matches for “{query}”.</p>
                  <p className="mt-1 text-xs text-muted">Try “projects”, “about”, or a tech name.</p>
                </div>
              )}

              {results.grouped.map((group) => (
                <div key={group.label} className="mb-1 last:mb-0">
                  <p className="eyebrow !text-[10px] px-4 sm:px-5 pt-3 pb-2">{group.label}</p>
                  {group.items.map((item) => {
                    const index = results.flat.findIndex((entry) => entry.id === item.id);
                    const isActive = index === safeIndex;
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        id={`command-item-${item.id}`}
                        data-index={index}
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => runItem(item)}
                        className={`mx-2 flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors ${
                          isActive ? 'bg-accent text-accent-ink' : 'text-ink hover:bg-surface-2'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 border shrink-0 ${
                            isActive ? 'border-accent-ink/30 text-accent-ink' : 'border-line text-soft'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium truncate">{item.title}</span>
                          <span
                            className={`block text-xs truncate ${
                              isActive ? 'text-accent-ink/70' : 'text-muted'
                            }`}
                          >
                            {item.subtitle}
                          </span>
                        </span>
                        {isActive ? (
                          <CornerDownLeft className="w-4 h-4 shrink-0 text-accent-ink/80" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4 shrink-0 text-muted" aria-hidden="true" />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="hidden sm:flex items-center justify-between gap-4 border-t border-line px-5 py-3">
              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="border border-line px-1.5 py-0.5">↑</kbd>
                  <kbd className="border border-line px-1.5 py-0.5">↓</kbd>
                  navigate
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="border border-line px-1.5 py-0.5">↵</kbd>
                  open
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Neo / Quick jump
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
