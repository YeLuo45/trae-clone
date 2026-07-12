const navItems = [
  { label: "产品", href: "#" },
  { label: "企业版", href: "#" },
  { label: "定价", href: "#" },
  { label: "文档", href: "#" },
  { label: "更新日志", href: "#" },
  { label: "社区", href: "#" },
  { label: "创造力大赛", href: "#", badge: "Hot" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background-dark/70 backdrop-blur-md border-b border-border-subtle">
      <div className="max-w-container-desktop mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <a href="/" className="flex items-center gap-2 font-display text-xl font-bold text-text-primary">
            <span>TRAE</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-text-secondary">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-text-primary transition flex items-center gap-1.5">
                {item.label}
                {item.badge && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/20 text-accent font-medium">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
            <a href="#" className="hover:text-text-primary transition flex items-center gap-1.5">
              SOLO
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/20 text-accent font-medium">内测</span>
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden md:block text-sm text-text-secondary hover:text-text-primary"
          >
            登录
          </a>
          <a
            href="#"
            className="text-sm bg-accent text-background-dark px-4 py-2 rounded-full font-medium hover:bg-accent/90 transition"
          >
            下载中心
          </a>
        </div>
      </div>
    </header>
  );
}