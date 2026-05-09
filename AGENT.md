# AGENT.md

## 项目概览

- 项目名：`paopaozhao-pet-grooming`
- 技术栈：Next.js 15、React 19、TypeScript
- 站点类型：单页中文品牌落地页，面向“泡泡爪宠物洗护店”
- 当前产物：一个以首页为核心的静态展示站，包含导航、首屏、服务、价格、门店亮点、宠物图库、顾客评价、联系方式和页脚

这个仓库的目标不是复杂业务系统，而是一个视觉完整、文案统一、可静态导出的品牌官网。改动时优先保证页面气质、内容一致性和导出兼容性。

## 目录速览

- `app/layout.tsx`：全局布局、`lang="zh-CN"`、站点 metadata
- `app/page.tsx`：首页装配层，只负责串联各 section
- `app/globals.css`：全局样式、配色变量、动效、响应式规则
- `components/sections.tsx`：页面主体 section 组件，绝大多数 UI 在这里
- `components/pet-illustration.tsx`：首屏 SVG 插画
- `components/current-year.tsx`：当前唯一的客户端组件，用于页脚年份
- `lib/content.ts`：页面文案和结构化内容的单一数据源
- `public/pets/*.png`：图库宠物图片素材
- `.next/`、`out/`、`node_modules/`、`tmp/`：生成目录或本地运行产物，不要手改

## 代码结构约定

- 文案、价格、导航、评价、联系信息等内容优先维护在 `lib/content.ts`，不要把同类信息分散硬编码到多个组件里。
- `app/page.tsx` 应尽量保持轻量，只做 section 组合，不承载复杂逻辑。
- 当前项目基本是服务端组件结构，只有 `components/current-year.tsx` 使用了 `"use client"`。新增客户端组件前，先确认是否真的需要交互或浏览器 API。
- 样式集中在 `app/globals.css`，项目目前没有引入 Tailwind、CSS Modules 或组件库，延续这一简单结构即可，除非用户明确要求重构。

## 视觉与文案风格

- 品牌语气：温柔、可靠、干净、轻高级，不要写成强促销或“电商叫卖”口吻。
- 文案语言：默认使用简体中文，除非需求明确要求双语或英文。
- 视觉语言：大量圆角卡片、暖色渐变、轻玻璃感面板、柔和阴影、少量漂浮/显现动效。
- 现有主色来自 `app/globals.css` 中的变量，例如 `--cream`、`--peach`、`--coral`、`--mint`、`--forest`、`--ink`。新增样式优先复用这些变量，避免另起一套颜色体系。
- 如果要扩展页面，优先保持“宠物护理品牌官网”的统一调性，不要突然引入企业后台、SaaS 控制台或电商促销页式样。

## 功能约束

- `next.config.mjs` 开启了 `output: "export"`，所以整个项目必须保持静态导出兼容。
- 避免引入依赖服务端运行时的能力，例如：
  - 依赖请求时执行的服务端逻辑
  - 必须在线处理的 API 路由
  - 需要 Node 服务器常驻的功能
- 新增页面或功能时，优先采用静态内容、前端交互或构建时可确定的数据。
- 现有页面导航使用锚点跳转（如 `#services`、`#pricing`），修改 section ID 时要同步检查导航链接。

## 开发命令

- 启动开发环境：`npm run dev`
- 生产构建并静态导出：`npm run build`
- TypeScript 检查：`npm run typecheck`

已验证情况：

- `npm run build` 当前可以成功执行，并会输出静态站点到 `out/`
- `npm run typecheck` 依赖 `.next/types`。如果首次拉起仓库就报找不到 `.next/types/**`，先运行一次 `npm run build` 或 `npm run dev` 再执行 typecheck

## 修改建议

- 改文案、价格、评价、门店信息：优先改 `lib/content.ts`
- 改页面结构或 section 排布：优先改 `components/sections.tsx` 与 `app/page.tsx`
- 改整体观感、排版、配色、响应式：优先改 `app/globals.css`
- 改首屏主视觉：查看 `components/pet-illustration.tsx` 与 `public/pets/`

如果新增内容型 section，推荐顺序是：

1. 先在 `lib/content.ts` 增加结构化数据
2. 再在 `components/sections.tsx` 增加 section 组件
3. 最后在 `app/globals.css` 补样式和响应式规则

## 提交前检查

- 运行 `npm run build`
- 如果改了 TypeScript / JSX，再运行 `npm run typecheck`
- 检查移动端断点下是否仍然通顺，尤其是：
  - 导航换行
  - Hero 区块按钮与浮层
  - 卡片网格在小屏是否退化为单列
- 检查新增图片是否有合适的 `alt`
- 不要把 `.next/`、`out/` 等生成目录当作源码修改

## 给后续代理的提醒

- 这是一个小而清晰的站点，优先做“少量、准确、风格统一”的修改，不要过度工程化。
- 除非用户明确要求，否则不要引入新的大型依赖、状态管理方案或复杂目录重构。
- 如果用户要改品牌定位、视觉风格或页面信息，先从 `lib/content.ts` 和 `app/globals.css` 理解现状，再做定向调整。
