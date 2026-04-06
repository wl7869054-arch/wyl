/**
 * 道法术器拆解器 - 网站配置
 * 修改此文件即可自定义网站设置
 */

const SITE_CONFIG = {
  // ==================== 动画强度设置 ====================
  animations: {
    intensity: "ultra",       // low/medium/high/ultra
    
    // 粒子效果
    particles: {
      enabled: true,
      count: 80,              // 粒子数量
      color: ["#1e3a5f", "#3d5a80", "#4a9b8e", "#d4a574"],
      size: { min: 2, max: 6 },
      speed: { min: 0.5, max: 2 },
      connectDistance: 150,   // 连线距离
      opacity: 0.6
    },

    // 鼠标跟随效果
    mouseFollow: {
      enabled: true,
      type: "magnetic",       // magnetic/trail/spotlight
      radius: 200,
      strength: 0.3
    },

    // 滚动视差
    parallax: {
      enabled: true,
      layers: 5,              // 视差层数
      speed: 0.5
    },

    // 文字动画
    text: {
      enabled: true,
      type: "scramble",       // scramble/typewriter/fade/slide
      speed: 50
    },

    // 卡片3D效果
    card3D: {
      enabled: true,
      rotateX: 15,
      rotateY: 15,
      perspective: 1000
    },

    // 背景动画
    background: {
      enabled: true,
      type: "gradient",       // gradient/wave/mesh
      speed: 8
    }
  },

  // ==================== 网站信息 ====================
  site: {
    title: "道法术器拆解器",
    subtitle: "认知分层框架",
    description: "把任何内容按「保值期」从高到低拆成四层",
    author: "AI Assistant",
    version: "2.0"
  }
};

// 导出配置（浏览器环境）
if (typeof window !== 'undefined') {
  window.SITE_CONFIG = SITE_CONFIG;
}
