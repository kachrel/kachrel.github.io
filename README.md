# 张曦月 (Xiyue Zhang) — Academic Homepage

Live site: https://kachrel.github.io/

## 目录结构与维护说明

- **`index.html` / `app.js`**：主学术主页（中英双语切换、浅色/深色主题切换、论文摘要/BibTeX 展开与图片灯箱放大）。更新文字、论文、动态或经历只需编辑 [`app.js`](app.js) 中的 `CONTENT.zh` 与 `CONTENT.en`。
- **`cv.html` / `cv.js`**：独立双语学术简历页，支持一键浏览器打印 / 导出 PDF。
- **`styles.css`**：浅色与深色两套主题变量集中在顶部的 `:root` 与 `[data-theme="dark"]`。
- **`assets/`**：个人头像（`avatar.jpg`）与论文示意图（`fig_rpa_arch.png`、`fig_rpa_ood.png`）。
- **本地预览**：在本目录运行 `python -m http.server 8080`，访问 `http://127.0.0.1:8080`。
