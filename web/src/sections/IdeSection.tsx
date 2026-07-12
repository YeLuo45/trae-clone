export function IdeSection() {
  return (
    <section className="bg-background py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-accent-glow pointer-events-none" />
      <div className="relative max-w-container-desktop mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary leading-tight mb-4">
            智能 IDE，
            <br />
            将 AI 融入你的工作流
          </h2>
          <p className="text-base text-text-secondary leading-relaxed">
            TRAE 旗下的 AI IDE 产品，以智能生产力为核心，灵活适配你的开发节奏，
            与你默契协作，共同实现高效、高质的项目交付。
          </p>
        </div>

        {/* 4 feature cards in row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { num: "1", title: "Agent", desc: "智能代码代理", img: "/assets/1-Agent.png" },
            { num: "2", title: "MCP", desc: "模型上下文协议", img: "/assets/2-MCP.png" },
            { num: "3", title: "Context", desc: "项目上下文感知", img: "/assets/3-Context.png" },
            { num: "4", title: "Autocomplete", desc: "智能代码补全", img: "/assets/4-Autocomplete.png" },
          ].map((f) => (
            <div
              key={f.num}
              className="rounded-2xl overflow-hidden border border-border-subtle bg-background-card card-hover"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={f.img}
                  alt={f.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-accent font-mono text-xs">{f.num}</span>
                  <span className="text-sm font-semibold text-text-primary">{f.title}</span>
                </div>
                <p className="text-xs text-text-secondary">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 bg-text-primary text-background-dark rounded-full text-sm font-semibold hover:bg-text-primary/90 transition"
          >
            下载 TRAE IDE
            <span>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}