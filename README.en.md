# Liquid Glass Skills · Mobile UI design for AI agents

[简体中文](README.md) · **English**　｜　[Skill](skills/mobile-liquid-glass/SKILL.md) · [Motion preview](docs/images/interaction.gif) · [Review checklist](skills/mobile-liquid-glass/references/review.md)

**Give your coding agent a practical way to design, implement and review Liquid Glass interfaces.** Use `mobile-liquid-glass` for floating navigation, segmented controls, search and sheets. Keep text readable, touch targets stationary and feedback immediate.

中英文液态玻璃设计技能，适用于 Codex、Claude Code 和支持 Agent Skills 的编程助手。

![A glass control switching between dawn, noon and dusk as the selected surface moves beneath fixed buttons](docs/images/interaction.gif)

[Still image](docs/images/lab.png) · [Offline demo source](skills/mobile-liquid-glass/assets/lab.html)

## Try it first

Download the repository and open `skills/mobile-liquid-glass/assets/lab.html` in a browser. The demo works offline without a server, package installation or API key.

1. Switch quickly between Dawn, Noon and Dusk. Watch the selection follow your last choice while the icons and hit areas stay put.
2. Open Display settings at the top right. Try Reduce transparency and Reduce motion separately. Compare the opaque surface, press feedback and instant selection. Any active system preference takes priority.
3. Press Tab to reach the control, use the arrow keys to change scenes and press Escape to close settings. The language button switches between English and Chinese.

The demo uses HTML, CSS, JavaScript and original SVG artwork. A rim highlight, tint and backdrop blur suggest depth. Browsers without blur support get a solid surface. The demo does not simulate optical refraction.

## Pro in practice

These are browser captures of the Pro mobile web app at a 390 × 844 CSS pixel viewport with isolated sample data. Select any image to see it at full resolution.

| Workspace · Light | Workspace · Dark | Action sheet |
| --- | --- | --- |
| [![Workspace search, categories and floating navigation](docs/images/workspace-light.png)](docs/images/workspace-light.png) | [![Dark workspace with a visible selection outline](docs/images/workspace-dark.png)](docs/images/workspace-dark.png) | [![A short action sheet above the dimmed workspace](docs/images/actions-dark.png)](docs/images/actions-dark.png) |
| Elevate search and navigation while keeping icons legible. | Soften highlights and keep the active item distinct. | Dim the background and leave the close action visible. |

| Sign in | Appearance | Workspace assistant |
| --- | --- | --- |
| [![Labeled fields and a prominent primary action](docs/images/sign-in-light.png)](docs/images/sign-in-light.png) | [![Segmented control and a checked theme in dark mode](docs/images/appearance-dark.png)](docs/images/appearance-dark.png) | [![Suggested questions and a stable composer](docs/images/guide-light.png)](docs/images/guide-light.png) |
| Pair solid input fields with a branded action. | Mark the current theme with a border, check and text. | Keep shortcuts near the composer and the reading area clear. |

## Install

```sh
git clone https://gitee.com/art-si/liquid-glass-skills.git
```

Copy the **entire** `skills/mobile-liquid-glass` directory into your project. Keep `agents`, `assets` and `references` together. If the skill already exists, compare local changes before updating.

| Agent | Expected path in your project | Invoke |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/mobile-liquid-glass/SKILL.md` | `$mobile-liquid-glass` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/mobile-liquid-glass/SKILL.md` | `/mobile-liquid-glass` |

Start a new session in the target project and try one of the prompts below. For other [Agent Skills](https://agentskills.io/specification) clients, use their supported skills directory. The agent applies the guidance when you ask it to inspect or change your interface. Your application has no runtime dependency on the demo.

## Prompts you can use

**Implement navigation**

> $mobile-liquid-glass Refine our existing bottom navigation. Preserve routes, branding and permissions. Move the selection under stationary buttons. Test rapid reversal, keyboard access, dark mode and scrolling to the last item. Return screenshots and measurements.

**Review without editing**

> $mobile-liquid-glass Compare these two settings screens. Identify differences in page titles and back buttons. Separate screenshot estimates from measurements in the code. Recommend the smallest fix and leave the files unchanged.

**Handle platform differences**

> $mobile-liquid-glass This uni-app screen runs on mobile web and WeChat Mini Programs. A long list scrolls behind the search box. Address text bleed, large system fonts and devices without blur. Report checks and outstanding device tests by platform.

For Claude Code, replace the leading command with `/mobile-liquid-glass`. Include page paths, screenshots, target platforms or existing components when available.

## Design and verification

| Question | Reference |
| --- | --- |
| Which surfaces need glass and how should headings and hit areas align? | [Materials and layout](skills/mobile-liquid-glass/references/materials.md) |
| What happens on cancellation, quick reversal, focus or loading? | [Interaction and motion](skills/mobile-liquid-glass/references/motion.md) |
| How do I catch failed filters, keyboard occlusion or a dock hiding content? | [Field review](skills/mobile-liquid-glass/references/review.md) |
| Which GitHub projects and platform guidance shaped the decisions? | [Sources and design decisions](skills/mobile-liquid-glass/references/sources.md) |

The guidance covers responsive web, H5, uni-app, mini programs and native mobile interfaces. The runnable example targets the web. Verify native materials, software keyboards, safe areas and performance on your target devices.

## Local checks and contributions

Run `node tests/links.cjs` at the repository root to check local references. The optional browser suite uses Playwright and requires Node.js.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/lab.cjs
```

To report a visual issue, include the platform, viewport, text scale, accessibility settings and an anonymized screenshot. For interaction changes, describe the static fallback, update both language editions and run the relevant checks.
