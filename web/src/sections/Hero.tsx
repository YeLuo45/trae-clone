const floatingTags = [
  { text: "整理调研报告", className: "top-[18%] left-[8%]" },
  { text: "生成 PPT", className: "top-[28%] left-[18%]" },
  { text: "梳理用户反馈", className: "top-[12%] right-[12%]" },
  { text: "制作专业 Skills", className: "top-[35%] right-[8%]" },
  { text: "搭建数据看板", className: "top-[50%] right-[18%]" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Halftone background with fade */}
      <div className="absolute inset-x-0 top-0 h-[640px] bg-halftone bg-halftone-fade opacity-60 pointer-events-none" />

      <div className="relative max-w-container-desktop mx-auto px-6 lg:px-8 pt-20 pb-24 md:pt-28">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-display text-6xl md:text-8xl font-bold text-text-primary leading-[0.95] mb-6">
            TRAE
          </h1>
          <p className="text-2xl md:text-3xl font-medium text-text-primary leading-tight mb-4">
            智能无限，协作无间
          </p>
          <p className="text-base text-text-secondary leading-relaxed max-w-2xl mx-auto mb-10">
            TRAE Work：全新上线的智能工作助手
            <br />
            TRAE IDE：你的专属 AI 开发工程师
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <a
              href="#"
              className="px-6 py-3 bg-accent text-background-dark rounded-full text-sm font-semibold hover:bg-accent/90 transition"
            >
              下载 TRAE Work
            </a>
            <a
              href="#"
              className="px-6 py-3 bg-text-primary text-background-dark rounded-full text-sm font-semibold hover:bg-text-primary/90 transition"
            >
              下载 TRAE IDE
            </a>
          </div>
          <a
            href="#"
            className="inline-block text-sm text-text-secondary hover:text-text-primary transition"
          >
            TRAE Work 网页版 →
          </a>
        </div>

        {/* Hero visual: phone mockup with floating tags */}
        <div className="mt-20 relative max-w-4xl mx-auto">
          {/* Floating capability tags around the phone */}
          {floatingTags.map((tag, i) => (
            <div
              key={tag.text}
              className={`hidden md:flex absolute z-10 px-3.5 py-1.5 rounded-full bg-background-elevated/80 backdrop-blur border border-border-medium text-xs text-text-primary font-medium float-tag float-tag-${i + 1} ${tag.className}`}
            >
              <span className="mr-1.5 text-accent">✦</span>
              {tag.text}
            </div>
          ))}

          {/* Center image: phone mockup with chat interface */}
          <div className="relative rounded-3xl overflow-hidden border border-border-subtle bg-background-card aspect-[16/9]">
            <img
              src="/assets/value-01.png"
              alt="TRAE Work mobile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}