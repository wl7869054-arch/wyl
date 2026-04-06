#!/usr/bin/env node
const https = require('https');
const fs = require('fs');
const path = require('path');

// Cloudflare Pages 部署
const projectDir = 'E:\\桌面\\daofashuqi';

console.log('🚀 准备 Cloudflare Pages 部署...');
console.log('');
console.log('请按以下步骤操作：');
console.log('');
console.log('1. 访问 https://dash.cloudflare.com/');
console.log('2. 登录你的 Cloudflare 账号');
console.log('3. 点击左侧 "Pages"');
console.log('4. 点击 "创建项目"');
console.log('5. 选择 "直接上传"');
console.log('6. 上传文件夹: E:\\桌面\\daofashuqi');
console.log('');
console.log('或者使用 Wrangler CLI:');
console.log('  npm install -g wrangler');
console.log('  wrangler pages deploy "E:\\桌面\\daofashuqi"');
