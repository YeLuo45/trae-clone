const columns = [
  {
    title: "联系我们",
    items: ["联系销售", "合作媒体", "媒体合作", "客户故事"],
  },
  {
    title: "下载",
    items: ["TRAE Work", "TRAE IDE", "TRAE CLI", "TRAE Skills"],
  },
  {
    title: "资源",
    items: ["产品文档", "更新日志", "支持中心", "开发社区"],
  },
  {
    title: "公司",
    items: ["关于我们", "加入我们", "商务合作", "法务说明"],
  },
];

export function Footer() {
  return (
    <footer className="bg-background border-t border-border-subtle">
      <div className="max-w-container-desktop mx-auto px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-12">
          {/* Logo + tagline */}
          <div className="max-w-sm">
            <div className="text-2xl font-bold text-text-primary font-display mb-3">
              TRAE
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              智能无限，协作无间。
              <br />
              Your AI-powered IDE.
            </p>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 flex-1 max-w-3xl">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-text-primary mb-4">{col.title}</h3>
                <ul className="space-y-2.5 text-xs text-text-secondary">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:text-text-primary transition">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4 text-xs text-text-tertiary">
          <div>© 2025 TRAE Clone · 仅供学习研究</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-text-primary transition">服务条款</a>
            <a href="#" className="hover:text-text-primary transition">隐私政策</a>
            <span>京 ICP 备 12345678 号</span>
          </div>
        </div>
      </div>
    </footer>
  );
}