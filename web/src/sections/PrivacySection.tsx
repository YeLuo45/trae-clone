const features = [
  {
    title: "数据隐私保护",
    desc: "严格遵守数据安全与隐私合规规范，对云端训练过程中可能涉及的数据安全问题进行多项保护。",
    icon: "shield",
  },
  {
    title: "安全访问控制",
    desc: "支持灵活的权限管理和团队空间管理，加入企业空间后支持数据隔离，防止数据泄露。",
    icon: "lock",
  },
  {
    title: "区域化部署",
    desc: "面向不同地域提供云端部署以及支持企业自建部署或私有化部署，方案成熟稳定。",
    icon: "globe",
  },
];

const iconPaths: Record<string, string> = {
  shield: "M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3z",
  lock: "M6 10V7a6 6 0 1 1 12 0v3M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z",
  globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c2.5 3 4 7 4 10s-1.5 7-4 10c-2.5-3-4-7-4-10s1.5-7 4-10z",
};

export function PrivacySection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="max-w-container-desktop mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary leading-tight mb-4">
            隐私与安全
          </h2>
          <p className="text-base text-text-secondary leading-relaxed">
            我们始终致力于保护用户的隐私与数据安全，让每个 TRAE 用户都能安心
            <br className="hidden md:block" />
            放心的使用 AI 来提升工作学习效率。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-background-card rounded-2xl border border-border-subtle p-8 card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={iconPaths[f.icon]} />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">{f.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}