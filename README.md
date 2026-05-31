# vault-index-updater

> Claude Code Skill：扫描 Obsidian Vault 自动生成/增量更新 MOC 知识库索引

## 安装

```bash
npx vault-index-updater
```

一行命令，自动注册到 Claude Code 的 skills 目录。重启 Claude Code 即可使用。

## 功能

| 功能 | 说明 |
|------|------|
| 🔍 **全量扫描** | 扫描整个 Vault 下所有 `.md` 文件 |
| ➕ **增量更新** | 只追加新笔记，不动已有条目 |
| 🗑️ **删除同步** | 笔记被删自动移出索引 |
| 🆕 **新文件夹识别** | 新增顶层文件夹自动创建分类章节 |
| 📝 **无 frontmatter 兜底** | 文件名当标题，首段当摘要 |
| 🎯 **指定 Vault 更新** | 只说"更新 XX"，只扫那个目录 |

## 使用

在 Claude Code 对话中说：

```
更新知识库索引          # 全量更新
只更新 Claude 这个 Vault   # 指定单个 Vault
```

## 索引格式

生成的索引用 MOC（内容地图）风格，按分类汇总所有笔记：

```markdown
## 1 🤖 Claude Code 专题

| # | 笔记 | 摘要 | 来源 |
|---|------|------|------|
| 5 | [[Claude Code 30+ 斜杠命令]] | ... | @yupi996 |
```

## 手动安装

```bash
git clone https://github.com/zhaozunjin/vault-index-updater.git
mkdir -p ~/.claude/skills/vault-index-updater
cp vault-index-updater/SKILL.md ~/.claude/skills/vault-index-updater/
```

## License

MIT
