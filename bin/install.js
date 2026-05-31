#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const SKILL_NAME = 'vault-index-updater';
const SKILL_DIR = path.join(os.homedir(), '.claude', 'skills', SKILL_NAME);

function main() {
  console.log('\n📦 Installing vault-index-updater skill...\n');

  // Ensure target directory exists
  fs.mkdirSync(SKILL_DIR, { recursive: true });

  // Locate SKILL.md from the npm package
  const srcFile = path.join(__dirname, '..', 'SKILL.md');

  if (!fs.existsSync(srcFile)) {
    console.error('❌ SKILL.md not found in package. Installation failed.');
    process.exit(1);
  }

  // Copy SKILL.md
  const destFile = path.join(SKILL_DIR, 'SKILL.md');
  fs.copyFileSync(srcFile, destFile);

  console.log(`✅ SKILL.md → ${destFile}`);

  // Verify
  if (fs.existsSync(destFile)) {
    const content = fs.readFileSync(destFile, 'utf-8');
    if (content.includes('vault-index-updater')) {
      console.log('✅ 安装验证通过');
      console.log('\n🎉 vault-index-updater skill 已就绪！');
      console.log('   重启 Claude Code 或在对话中说 "更新知识库索引" 即可触发。\n');
    } else {
      console.warn('⚠️  文件内容异常，请重新安装');
      process.exit(1);
    }
  } else {
    console.error('❌ 安装失败');
    process.exit(1);
  }
}

main();
