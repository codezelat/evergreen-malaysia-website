export function TradePageHeading({ title, description }: { title: string; description?: string }) {
  return (
    <section aria-labelledby="page-heading" className="border-b border-evergreen-950/10 bg-mist">
      <div className="site-container py-12 sm:py-16">
        <div aria-hidden="true" className="mb-5 h-px w-10 bg-evergreen-800" />
        <h1 id="page-heading" className="text-[clamp(2.65rem,6vw,5.25rem)] font-semibold leading-none tracking-[-0.065em] text-evergreen-950">
          {title}
        </h1>
        {description && <p className="body-copy mt-4 max-w-2xl">{description}</p>}
      </div>
    </section>
  );
}
