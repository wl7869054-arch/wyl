#!/usr/bin/env node
const { spawn } = require('child_process');
const path = require('path');

const projectDir = 'E:\\桌面\\daofashuqi';
const domain = 'daofashuqi-tool.surge.sh';

console.log('🚀 正在部署到 Surge...');
console.log(`📁 项目目录: ${projectDir}`);
console.log(`🌐 域名: ${domain}`);
console.log('');

const surge = spawn('npx', ['surge', projectDir, '--domain', domain], {
  stdio: 'inherit',
  shell: true
});

surge.on('close', (code) => {
  if (code === 0) {
    console.log('');
    console.log('✅ 部署成功！');
    console.log(`🔗 访问地址: http://${domain}`);
  } else {
    console.log('');
    console.log('❌ 部署失败');
  }
});
