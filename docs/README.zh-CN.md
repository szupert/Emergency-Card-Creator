# Emergency Card Creator

**免费、离线优先的紧急信息卡生成器。**

**语言：** [Magyar（默认）](../README.md) · [English](README.en.md) · [Deutsch](README.de.md) · **简体中文**

## 主要功能
制作银行卡尺寸（85.60 × 53.98 毫米）的可打印紧急信息卡。二维码直接包含**可阅读的多行文字**，而不是网页链接。独立的网页生成器使用随项目提供的 JavaScript，不会将填写的数据上传到服务器。编辑器支持匈牙利语、英语、德语和简体中文。

## 使用方法
1. 下载此 GitHub 仓库。
2. 在浏览器中打开 `index.html`。
3. 选择语言，首次测试请使用**虚构数据**。
4. 导出 SVG、PNG、单独的二维码 PNG 或文字文件，也可以按 100% 实际尺寸打印。
5. 用另一部关闭移动数据的手机扫描二维码。

## 注意事项
不同手机对纯文字二维码的显示方式可能不同。二维码和 NFC 标签中的内容可能被任何人读取；填写医疗身份号码及健康信息前请了解隐私风险。自行填写的血型不能代替医疗机构核验。

仓库仅包含所有者自己的 Kisstontour 摩托车卡片示例：`examples/Kisstontour_own_card.svg`。示意图中的二维码尚未验证为可用于真实紧急情况的二维码。

## 开发文档
[AI 交接](START_HERE_AI.md) · [路线图](ROADMAP.md) · [架构](ARCHITECTURE.md) · [安全](SECURITY.md) · [多语言](I18N.md)

```bash
node --check assets/app.js
node --check assets/i18n.js
```

**状态：** 源码已同步，但设备扫码和实体打印测试仍需完成。NFC 写卡工具及在线用户资料服务属于后续模块。项目源代码尚未选择开源许可证。
