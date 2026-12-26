export default function PageHeader({ index, label, title, serif, description, meta = [], children }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 bg-grid pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="wrap relative z-10 pt-16 sm:pt-24 pb-14 sm:pb-20">
        <div className="flex items-center gap-4 mb-10">
          {index && <span className="font-mono text-[11px] text-accent">{index}</span>}
          <span className="h-px w-8 bg-line-strong" />
          <span className="eyebrow">{label}</span>
        </div>

        <h1 className="display-xl text-[clamp(3.4rem,10vw,9rem)] text-ink max-w-5xl">
          {title}
          {serif && (
            <>
              {' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">{serif}</span>
            </>
          )}
        </h1>

        {description && (
          <p className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-soft">{description}</p>
        )}

        {meta.length > 0 && (
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow !text-[10px] mb-1">{item.label}</dt>
                <dd className="text-sm text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {children}
      </div>
    </section>
  );
}
