#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectDir = 'E:\\桌面\\daofashuqi';

console.log('🚀 正在部署到 Vercel...');
console.log('');

try {
  // 检查 vercel CLI
  try {
    execSync('npx vercel --version', { stdio: 'ignore' });
  } catch (e) {
    console.log('📦 安装 Vercel CLI...');
    execSync('npm install -g vercel', { stdio: 'inherit' });
  }

  console.log('📁 项目目录:', projectDir);
  console.log('');
  console.log('⚠️  Vercel 需要登录，请在浏览器中完成授权');
  console.log('');

  // 部署
  const result = execSync('npx vercel --yes', {
    cwd: projectDir,
    stdio: 'inherit',
    encoding: 'utf8'
  });

  console.log('');
  console.log('✅ 部署完成！');
} catch (error) {
  console.log('');
  console.log('❌ 部署失败:', error.message);
  console.log('');
  console.log('💡 建议：');
  console.log('   1. 运行: npx vercel login');
  console.log('   2. 登录后重新部署');
}
