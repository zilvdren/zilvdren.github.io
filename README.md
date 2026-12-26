# 盘腿修仙 · 个人博客

纯静态个人博客，托管于 GitHub Pages：https://zilvdren.github.io/

零外部依赖（不引 CDN / 外链字体 / 外链图片），打开快、好维护。

## 结构

- `index.html` — 首页（文章列表、标签筛选、站内搜索、深色/浅色切换）
- `posts/` — 文章页（每篇一个 HTML）
- `about.html` — 关于页
- `style.css` / `app.js` — 样式与脚本
- `404.html` / `favicon.svg` / `robots.txt`

## 发新文章

1. 在 `posts/` 下复制一篇文章改内容；
2. 在 `index.html` 的 `POSTS` 数组最前面加一条记录（标题、日期、标签、摘要、链接）；
3. 推送到仓库，GitHub Pages 自动发布。
