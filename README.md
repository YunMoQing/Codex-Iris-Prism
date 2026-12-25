# 黑曜 Codex 双龙版

[English](README.en.md)　·　[更新日志](CHANGELOG.md) · [维护计划](ROADMAP.md)　·　[反馈问题](https://github.com/YunMoQing/Codex-Iris-Prism/issues/new/choose)　·　[参与开发](CONTRIBUTING.md)

**v1.4.5 · 浅色主题更新**　[暖白画册](images/album.png) 的米白像一页书纸，[白昼冷晶](images/daylight.png) 则带一点冷蓝。这次把两套主题的消息文字、会话标题和侧栏一起重新调了色。

![暖白画册和白昼冷晶并排预览](images/light-145.png)

**[下载 Windows x64 安装程序](https://github.com/YunMoQing/Codex-Iris-Prism/releases/download/v1.4.5/IrisPrism-1.4.5-Win-x64.exe)**　·　[完整 ZIP](https://github.com/YunMoQing/Codex-Iris-Prism/releases/download/v1.4.5/IrisPrism-1.4.5-Share.zip)　·　[校验值](https://github.com/YunMoQing/Codex-Iris-Prism/releases/download/v1.4.5/SHA256SUMS.txt)

Windows 10 / 11 x64　·　v1.4.5　·　非官方皮肤　·　[MIT](LICENSE)

带附件的消息也能看清，浅色对话顶部的黑条已移除，侧栏渐变平滑过渡到列表。喜欢现在的配色和伙伴搭配，可以按 **Alt + Shift + I** 生成分享码。[查看完整公告](https://github.com/YunMoQing/Codex-Iris-Prism/releases/tag/v1.4.5)

这是 Windows 版 Codex 的桌面皮肤。输入框边的龙娘和小白龙会散步、打盹，回复时还会敲键盘和吐火。悬停用量条，查看上下文、缓存和剩余额度。

## 第一次使用

1. 先安装并启动过 Windows 版 Codex。保存工作，从系统托盘退出 Codex 和其他 Tweaks 启动器。
2. 上方两个包任选一个。EXE 可直接安装，ZIP 解压后包含相同的 EXE、[AI 安装说明](AI安装说明.md)和源码。GitHub 自动生成的 Source code 只含仓库文件。
3. 安装程序尚未数字签名。请核对下载来源与校验值，再决定是否运行。默认保留 Codex 当前外观，深色同步可选。
4. 安装后启动器会请求本机统计权限。请阅读提示后自行决定。拒绝授权会关闭本次双龙启动器，Codex 保持打开。
5. 日常双击桌面 **Codex 双龙版**。原版图标仍保留。按 **Alt + Shift + I** 或右键像素龙打开设置。

<details><summary>如何核对下载文件</summary>

在下载目录打开 PowerShell，运行下面的命令，将输出与同一发行版的 [SHA256SUMS.txt](https://github.com/YunMoQing/Codex-Iris-Prism/releases/download/v1.4.5/SHA256SUMS.txt) 对照。若下载 ZIP，请替换文件名。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\IrisPrism-1.4.5-Win-x64.exe
```

文件校验仅用于比对内容。若来源不明、校验不符或系统阻止运行，请停止安装。

</details>

## 换主题，带走你的设置

打开设置，在深空黑曜、暖白画册、暖炭玄岩、白昼冷晶之间切换。启用「跟随系统深浅色」后，系统会在深空黑曜和暖白画册之间切换。

| 深空黑曜 | 暖白画册 |
| --- | --- |
| ![深空黑曜](images/night.png) | ![暖白画册](images/album.png) |
| **暖炭玄岩** | **白昼冷晶** |
| ![暖炭玄岩](images/coal.png) | ![白昼冷晶](images/daylight.png) |

展开「分享外观与兼容性检查」，点击「生成分享码」，按 Ctrl + C 复制。接收方粘贴后点击「应用外观」，可撤销最近一次导入。分享码只含界面和伙伴设置。读取本地用量、首页用量概览、登录信息与会话均不会随分享码传递。

## 输入框旁的小工具

![模型胶囊与推理强度](images/model.png)

- 拖动伙伴可以换位置，松手可以抛起。原生菜单展开时，伙伴留在菜单后面。
- 鼠标经过输入框时边框随光点移动。推理强度滑块沿用客户端提供的档位。皮肤不会开放新模型、提升额度或改变运行速度。
- 新聊天页可看本机用量概览。已有会话中，悬停用量条可以查看上下文、缓存与剩余额度。

![上下文试管和本机统计示例](images/usage.png)

图片来自离线示例。速率根据相邻用量记录估算，包含等待与工具耗时。缓存命中率按累计缓存输入量除以累计输入量计算。实际窗口上限由日志提供。「最近活跃」可能对应另一条会话。缺少数据时部分指标不会出现。

## 升级、回退和停用

- **从 1.4.4 升级**　先退出旧启动器和 Codex，再运行新安装包。识别到原版独立安装目录后，首次安装会迁移偏好和统计开关，授权仍需重新确认。原快捷方式匹配时会留一份「Codex 双龙版 (1.4.4)」作为回退入口。其他同名快捷方式不会被覆盖。
- **回退**　先退出新版启动器和 Codex，再打开旧版入口。请勿同时运行两套启动器。
- **停用**　在托盘打开管理窗口，停用双龙并退出启动器及 Codex，随后从原版图标进入。若曾同步深色外观，可在 Codex 设置中调回。
- **卸载新版**　退出后移除新版桌面快捷方式和 `%LOCALAPPDATA%\IrisPrism\Twin145`。不要删除个人 `.codex` 目录。旧版独立保存在 `Twin144`。
- **更新**　从 [Releases](https://github.com/YunMoQing/Codex-Iris-Prism/releases/latest) 获取正式版。可在仓库右上角 Watch 的 Custom 中订阅 Releases。

## 权限、兼容性和许可

独立版用 Codex Tweaks 3.5.13 的本机调试连接加载皮肤，包含独立的 Node.js 24.21.0。获准后统计组件从本机 Codex 会话文件提取 `token_count` 事件，用于估算用量，并将偏好保存在本机。统计组件不会上传日志。详见 [数据说明](PRIVACY.md)。

界面选择器参考 Windows 客户端 26.1218.6710.0。可在聊天页展开「分享外观与兼容性检查」，查看输入框和模型按钮是否被识别。检测结果取决于当前页面。已通过隔离安装及离线界面测试，其他设备和未来客户端版本可能有差异。

本项目与 OpenAI 无隶属关系，不含 Codex 客户端。项目原创代码采用 [MIT 许可](LICENSE)。感谢 [Codex Tweaks](https://github.com/codex-tweaks/codex-tweaks) 和 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) 提供工具与设计灵感。第三方组件分别遵循 [Licenses](Licenses/) 中的许可。
