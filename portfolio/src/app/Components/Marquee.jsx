'use client';

const defaultItems = [
  'Full-Stack Development',
  'Interface Engineering',
  'Next.js & React',
  'Flutter',
  'IoT & Embedded',
  'UI Implementation',
];

export default function Marquee({ items = defaultItems, className = '' }) {
  const sequence = [...items, ...items];

  return (
    <div
      className={`marquee relative overflow-hidden border-y border-line bg-surface/50 py-5 select-none ${className}`}
      aria-hidden="true"
    >
      <div className="marquee-track items-center">
        {sequence.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center shrink-0">
            <span className="px-8 font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-soft whitespace-nowrap">
              {item}
            </span>
            <span className="w-1.5 h-1.5 bg-accent rotate-45 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
