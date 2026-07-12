export function AgentSection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="max-w-container-desktop mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary leading-tight mb-6">
              自定义智能体，
              <br />
              <span className="text-accent">构建专属团队</span>
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              TRAE 推出全新可自由配置的智能体体系，打造开放的智能体生态。
              你可以根据需求灵活定义工具、技能和任务逻辑，轻松构建专属的 AI 智能体团队。
              无论何种职业，TRAE，让 AI 成为你团队的一员。
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border-subtle bg-background-card">
            <img
              src="/assets/value-04.png"
              alt="自定义智能体"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}