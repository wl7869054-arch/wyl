# 道法术器拆解器 - 项目说明

## 项目简介
一个交互式的认知分层框架网页工具，帮助用户理解"道法术器"四层结构。

## 文件结构
```
daofashuqi/
├── index.html          # 主页面（完整功能）
├── config.js           # 配置文件（可修改动画、颜色等）
├── README.md           # 本说明文件
└── deploy/
    ├── vercel.json     # Vercel 部署配置
    └── netlify.toml    # Netlify 部署配置
```

## 快速使用

### 1. 本地打开
直接用浏览器打开 `index.html` 即可查看效果。

### 2. 部署到免费平台

#### Vercel (推荐)
```bash
npm i -g vercel
vercel --prod
```

#### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=.
```

#### GitHub Pages
1. 上传代码到 GitHub 仓库
2. 在仓库 Settings > Pages 中启用
3. 选择 main 分支作为源

## 自定义配置

修改 `config.js` 文件：

```javascript
animations: {
    intensity: "ultra",     // 动画强度: low/medium/high/ultra
    particles: { enabled: true, count: 80 },
    mouseFollow: { enabled: true },
    card3D: { enabled: true }
}
```

## 功能特性
- ✨ 粒子背景动画
- 🖱️ 鼠标跟随光效
- 📝 文字打乱动画
- 🎴 3D 卡片悬停
- 📊 动态评分条
- 🎨 渐变色彩主题
- 📱 响应式设计

## 技术栈
- HTML5 + CSS3 (无框架依赖)
- 原生 JavaScript
- Canvas 粒子系统
- CSS 3D 变换
- Intersection Observer API

---
制作日期：2026年4月6日
