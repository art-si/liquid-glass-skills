# Liquid Glass Skills · 液态玻璃设计技能

**简体中文** · [English](README.en.md)　｜　[技能入口](skills/mobile-liquid-glass/SKILL.md) · [交互动效](docs/images/interaction.gif) · [验收清单](skills/mobile-liquid-glass/references/review.md)

**让 AI 编程助手把液态玻璃用在真正需要操作的地方。** 用 `mobile-liquid-glass` 设计、实现或检查移动端的悬浮导航、分段选择、搜索框和底部面板。文字保持清晰，按钮位置稳定，按下和切换都有反馈。

Reusable Agent Skills for Liquid Glass UI design, mobile accessibility and motion in Codex and Claude Code.

![液态玻璃示例中分段控件随清晨、正午与暮色切换，三个按钮位置保持不变](docs/images/interaction.gif)

[查看静态效果](docs/images/lab.png) · [查看离线演示源码](skills/mobile-liquid-glass/assets/lab.html)

## 先试一下

下载仓库后，用浏览器打开 `skills/mobile-liquid-glass/assets/lab.html`。无需安装依赖、启动服务或提供密钥。

1. 在清晨、正午和暮色之间连续切换。看选中底色追随选择，图标和点击范围留在原处。
2. 点右上角的显示设置，分别打开「降低透明度」和「减少动态效果」。比较实色底、按下反馈和直接切换。系统已启用的偏好会优先生效。
3. 用 Tab 进入控件，方向键选择时段，Esc 关闭设置。用右上角的语言按钮切换中英文。

演示以 HTML、CSS、JavaScript 和原创 SVG 绘制。亮边、底色与背景模糊表现玻璃的厚度。无模糊支持时使用实色。示例未实现物理折射。

## Pro 实际页面

以下是移动端 Pro 的 H5 浏览器截图，视口为 390 × 844 CSS 像素，使用隔离的演示数据。点击图片可查看原图。

| 工作台 · 浅色 | 工作台 · 深色 | 底部操作面板 |
| --- | --- | --- |
| [![工作台的搜索、分类与悬浮导航](docs/images/workspace-light.png)](docs/images/workspace-light.png) | [![深色工作台里的选中轮廓与标签](docs/images/workspace-dark.png)](docs/images/workspace-dark.png) | [![底部面板浮在变暗的工作台上](docs/images/actions-dark.png)](docs/images/actions-dark.png) |
| 搜索和导航浮起，应用图标保持清楚。 | 收敛高光，保留文字与选中轮廓。 | 遮罩明确当前操作层，关闭入口独立可见。 |

| 账号登录 | 外观设置 | 工作台助手 |
| --- | --- | --- |
| [![登录页的字段标签、实底输入框和主操作](docs/images/sign-in-light.png)](docs/images/sign-in-light.png) | [![外观设置里的分段选择和主题勾选](docs/images/appearance-dark.png)](docs/images/appearance-dark.png) | [![工作台助手里的问题列表与底部输入区](docs/images/guide-light.png)](docs/images/guide-light.png) |
| 输入框用实底，主操作用品牌色。 | 主题同时用边框、勾选和文字标记。 | 阅读区保持稳定，常用操作靠近输入区。 |

## 安装

```sh
git clone https://gitee.com/art-si/liquid-glass-skills.git
```

把仓库中的 **整个** `skills/mobile-liquid-glass` 文件夹复制到目标项目里。保留 `agents`、`assets` 和 `references`。若已有同名技能，先比较本地改动再更新。

| 工具 | 安装后应看到的文件 | 在对话中调用 |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/mobile-liquid-glass/SKILL.md` | `$mobile-liquid-glass` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/mobile-liquid-glass/SKILL.md` | `/mobile-liquid-glass` |

在目标项目中打开新会话，输入下方示例。其他支持 [Agent Skills](https://agentskills.io/specification) 的工具请使用各自的技能目录。安装技能后由编程助手按请求修改或检查项目，无需把示例代码打包到应用里。

## 直接复制试用

**实现一条导航**

> $mobile-liquid-glass 请改造现有移动端底栏。保留路由、品牌色和权限。让选中底色平滑跟随，按钮不要位移。验证快速切换、键盘、暗色及滚动到最后一行。给我截图和实际测量值。

**只做一次视觉评审**

> $mobile-liquid-glass 对比这两张设置页截图。先指出标题和返回按钮的差异，区分图片估算与代码实测。只给修复建议，不改代码。

**处理兼容性**

> $mobile-liquid-glass 这页用 uni-app 实现，H5 与微信小程序都要可用。搜索框下面有长列表。请处理滚动透字、系统大字和无模糊能力的情况，分别列出各端实测与待验证项。

Claude Code 用户把示例开头换成 `/mobile-liquid-glass`。附上页面路径、截图、运行目标或现有组件，能让结果更贴近项目。

## 设计与验证

| 想解决的问题 | 阅读 |
| --- | --- |
| 哪些区域适合玻璃，标题和触控如何统一 | [材质与布局](skills/mobile-liquid-glass/references/materials.md) |
| 如何处理按下取消、快速反向切换、焦点与加载 | [交互与动效](skills/mobile-liquid-glass/references/motion.md) |
| 如何判断滤镜失效、键盘遮挡、底栏盖住内容 | [实测清单](skills/mobile-liquid-glass/references/review.md) |
| 参考了哪些 GitHub 项目与平台规范 | [来源与设计取舍](skills/mobile-liquid-glass/references/sources.md) |

规则可用于响应式 Web、H5、uni-app、小程序与原生移动端。仓库附带的可运行示例是 Web 版本。原生材质、系统键盘、安全区和低端机性能需要在目标设备复测。

## 本地检查与贡献

从仓库根目录执行 `node tests/links.cjs` 检查本地引用。可选的浏览器回归测试使用 Playwright，运行前请先安装 Node.js。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/lab.cjs
```

欢迎提交可复现的界面问题，附上平台、视口、字号、偏好设置和脱敏截图。修改交互时请同时说明静态回退，更新中英文文档并运行相关检查。
