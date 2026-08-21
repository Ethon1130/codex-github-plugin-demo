# codex-github-plugin-demo

演示仓库：配合《GitHub 插件实战：从 Issue 到 Pull Request 让 Codex 跑完整流程》教程使用。

场景是一个极简登录表单状态控制器（`src/loginController.js` + `public/index.html`），
用于演示“Issue → 只读调查 → 测试先行修复 → Draft PR → CI 审查”的完整流程。

## 命令

```bash
npm run lint   # 语法检查
npm test       # node:test 单元测试
```

无第三方依赖，Node.js 22 即可运行。
