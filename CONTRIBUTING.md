# 参与双龙版 · Contributing

可以用中文或英文提交 [问题与想法](https://github.com/YunMoQing/Codex-Iris-Prism/issues/new/choose)。报告显示异常时请写明 Windows 和 Codex 版本、皮肤版本、主题、显示缩放、系统深浅色，以及能稳定复现的最短步骤。请使用示例内容或脱敏截图。

## 从界面测试开始

`源码/双龙皮肤/src` 中，`style.js` 负责样式，`index.js` 负责布局和设置，`companions.js` 负责像素伙伴，`assets.js` 定义配色，`node.js` 读取本机用量。独立安装器与启动器位于 `源码/Windows`。

在装有 Node.js 24 和 Microsoft Edge 的 Windows 电脑上，进入仓库根目录，使用 PowerShell 运行以下命令。测试工具只放在仓库根目录，避免改变皮肤本身的依赖。

```powershell
npm install --no-save --package-lock=false playwright sharp
node tests/theme-surfaces.cjs
```

测试使用示例页面和离线浏览器环境，无需启动或登录 Codex。检查四个主题和自动模式、两种系统配色、消息对比度、侧栏过渡、标题栏拖动区域、分享码导入及撤销。示例图写进 `dist`。安装程序内的完整 Windows 运行环境由维护者独立打包，界面测试不需要该环境。

## 提交建议

1. 从最新 `main` 建立分支。一次改动聚焦一件事，写清动机、验证方法和可能的兼容性影响。
2. 改动主题时检查两种浅色和两种深色。保留窗口拖动、键盘导航、系统减少动效、原生菜单与权限提示。不要修改模型选择或发送行为。
3. 统计逻辑使用合成样本测试。不要提交登录信息、个人路径、会话文件、授权记录、真实用量、未打码截图或构建产物。
4. 在拉取请求中说明测试范围和未验证项。贡献的原创代码需能在本仓库 MIT 许可下分发。请说明新增第三方材料的来源和许可。

## English

Issues and pull requests are welcome in English or Chinese. Include a minimal reproduction, client and skin versions, display scale, and the selected system and skin palettes. Use synthetic data. Never post credentials, session logs, private paths, authorization records, or unredacted screenshots.

Run the commands above from the repository root on Windows with Node.js 24 and Edge. The offline fixture loads the renderer only. Keep changes focused and preserve native controls, reduced motion, keyboard access, and privacy choices. List the checks you ran and any gaps. Contributions should be compatible with the MIT license.
