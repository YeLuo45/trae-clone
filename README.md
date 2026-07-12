# TRAE Clone

https://www.trae.cn/ 的视觉克隆。Vite + React 18 + TypeScript 5 + Tailwind v3。

## 设计风格

- **Dark theme** — bg: `#0a0b0d` (near-black)
- **Green accent** — `#32f08c` (TRAE green, ByteDance 风格)
- **Inter font** + 思源黑体 / PingFang SC
- 11 sections: Header + Hero (halftone bg + floating tags) + 全新 TRAE Work + 2-col Features + 智能 IDE 4-card + 自定义智能体 + 隐私与安全 3-card + Final CTA + Footer

## 快速开始

```bash
cd web/
npm install
npm run dev          # http://127.0.0.1:5173
npm run build        # 生产构建 → web/dist/
```

## 部署到 GitHub Pages

`web/vite.config.ts` 已配置 `base: './'`，产物走相对路径。

`.github/workflows/deploy.yml` 已配好，推 main 后自动 build + deploy 到 GitHub Pages。

## 数据来源

通过 Playwright 直接访问 `https://www.trae.cn/` 抓取（无 Cloudflare 拦截）。8 张图片素材从 `lf-cdn.trae.com.cn` (字节跳动 CDN) 真实下载。

## 包含内容

- 11 sections 完整还原
- 真实素材：1 favicon + 4 张 product mockup screenshots + 4 张 IDE features
- Dark theme 配色（提取自真实 site）
- Halftone hero background (CSS dot pattern)
- Floating tag animations on hero
- 响应式：mobile (390px) / desktop (1440px) 已验证

## 已知限制

- TRAE 官方页有 hero 视频 + 复杂动画，clone 用静态截图 + CSS halftone 模拟
- 浮动 tags 动画简化（仅 5 个 tag + 简单 Y 浮动）
- 隐私安全 3 cards 用 SVG icon 占位，无真实图标
- 素材来自字节 CDN，**仅供学习研究**

## License

MIT (clone code only; assets © ByteDance/TRAE)