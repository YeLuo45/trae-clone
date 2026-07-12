export function WorkSection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="max-w-container-desktop mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary leading-tight mb-4">
            <span className="text-text-primary">全新 </span>
            <span className="text-accent">TRAE Work</span>
          </h2>
          <p className="text-base text-text-secondary">
            桌面端、网页版和移动端全量上线
          </p>
        </div>

        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-background-dark rounded-full text-sm font-semibold hover:bg-accent/90 transition"
          >
            <span>✦</span>
            即刻探索 TRAE Work
          </a>
        </div>
      </div>
    </section>
  );
}