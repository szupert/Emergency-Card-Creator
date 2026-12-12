# Emergency Card Creator

**免费、离线优先的紧急信息卡生成器。**

**语言：** [Magyar（默认）](../README.md) · [English](README.en.md) · [Deutsch](README.de.md) · **简体中文**

## 主要功能
制作银行卡尺寸（85.60 × 53.98 毫米）的可打印紧急信息卡。二维码直接包含**可阅读的多行文字**，而不是网页链接。独立的网页生成器使用随项目提供的 JavaScript，不会将填写的数据上传到服务器。编辑器支持匈牙利语、英语、德语和简体中文。


### v1.2 功能
20 种卡片和 20 种贴纸主题；独立贴纸形状、本地处理自定义背景图、分别选择 QR/NFC 字段、10 个额外紧急信息字段及 1080 × 1920 手机壁纸。NFC 导出支持 NDEF、Type 2 TLV、HEX、写卡 JSON，并检查 NTAG213/215/216 容量。印刷二维码仅包含文字，不含网址；NFC URI 可选。

[研究](RESEARCH.md) · [NFC 导出](NFC_EXPORT.md) · [v1.2 测试](TEST_RESULTS_V1.2.md)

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

**状态：** v1.2 数字测试通过；实体卡、NFC 写卡、手机扫码及实际部署尚未验证。项目许可证尚未选择。

## v1.3 项目及印刷工具
支持本地可编辑 `.ecc` 文件导入导出（未加密，请妥善保管）、二维码文本比较与导入、浏览器支持时的原生图片解码、最多三个 HTTPS 社交链接二维码及重要提示的独立背面、SVG／600 DPI PNG、带裁切标记的 A4 多张印刷及二维码信息表。实体印刷、NFC 写卡及通用图像解码尚未验证。[测试报告](TEST_RESULTS_V1.3.md)。

## v1.4：宠物牌及行李牌

打开 [tags.html](../tags.html)。七种标称尺寸，仅包含主人姓名、电话及宠物姓名（仅宠物牌）；独立二维码、实际尺寸打印、SVG 和 600 DPI PNG。48 种 NFC/HF RFID 导出配置，并非硬件驱动；其他标签需要确认实际容量。支持 Type 4 NLEN 或逻辑 NDEF 导出。暂不支持 LF、UHF 或动物植入芯片。[NFC](NFC_EXPORT.md) · [测试](TEST_RESULTS_V1.4.md)。
