export function FinalCTA() {
  return (
    <section className="bg-background py-20 md:py-28 border-t border-border-subtle">
      <div className="max-w-container-desktop mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary leading-tight">
              TRAE IDE
            </h2>
            <p className="text-xl text-text-secondary mt-1">先一步体验未来</p>
          </div>
          <a
            href="#"
            className="px-6 py-3 bg-accent text-background-dark rounded-full text-sm font-semibold hover:bg-accent/90 transition flex items-center gap-2"
          >
            下载
            <span>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}