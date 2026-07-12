const features = [
  {
    index: "00",
    title: "全场景提效，释放你的生产力潜能",
    desc: "从研究到执行，TRAE Work 在每一个环节为你提速，让生产力倍增。",
    image: "/assets/value-02.png",
  },
  {
    index: "01",
    title: "支持 AI Coding Agent，流畅推动每一步开发",
    desc: "TRAE 内置强大的 AI 编程代理，可自动执行复杂编码任务，生成高质量代码。",
    image: "/assets/value-03.png",
  },
];

export function PossibilitiesSection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="max-w-container-desktop mx-auto px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary leading-tight mb-16 max-w-2xl">
          TRAE 为你解锁
          <br />
          <span className="text-accent">全新可能</span>
        </h2>

        <div className="space-y-16">
          {features.map((f) => (
            <div key={f.index} className="grid md:grid-cols-2 gap-8 items-center">
              <div className={f.index === "01" ? "md:order-2" : ""}>
                <div className="text-accent font-mono text-sm mb-2">[{f.index}]</div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-text-primary leading-tight mb-3">
                  {f.title}
                </h3>
                <p className="text-base text-text-secondary leading-relaxed">
                  {f.desc}
                </p>
              </div>
              <div className={f.index === "01" ? "md:order-1" : ""}>
                <div className="rounded-2xl overflow-hidden border border-border-subtle bg-background-card">
                  <img
                    src={f.image}
                    alt={f.title}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}