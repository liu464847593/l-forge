# l-forge

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## 打包（单包发布）

只有 `packages/l-forge` 会发布，内部包 `components` / `hooks` / `utils` 在构建时
被**内联**进产物（不 external），消费方只需安装 `l-forge` 一个包。

```bash
pnpm build:lib   # 产物在 packages/l-forge/dist
```

产物：

```
dist/index.mjs   # 单文件 ESM
dist/index.cjs   # 单文件 CJS
dist/style.css   # 所有组件样式合并
dist/index.d.ts  # 类型声明（由 unplugin-dts 生成）
```

消费方：

```ts
import { MoDialog, MoListView, useDialog } from 'l-forge'
import 'element-plus/dist/index.css' // element-plus 官方样式
import 'l-forge/style.css' // l-forge 组件样式
```

`vue` / `element-plus` / `@element-plus/icons-vue` 是 peerDependencies，由使用方提供。

### 几个关键配置（`packages/l-forge/vite.config.ts`）

| 配置                                                           | 作用                                                                        |
| -------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `external` 只含 `vue`/`element-plus`/`@element-plus/icons-vue` | `@l-forge/*` 必须内联，否则消费方装不到子包                                 |
| `unpluginDts({ bundleTypes: true })`                           | 用 api-extractor 把类型合并成**单个** `dist/index.d.ts`（自包含）           |
| `unpluginDts({ processor: 'vue' })`                            | 必须显式指定：自动探测只看 include 里有没有 `.vue` 字面量，目录通配探测不到 |
| `tsconfig.build.json` 的 `rootDir: ".."`                       | 公共根目录锚定到 `packages/`，否则子包 d.ts 会落到 outDir 外被丢弃          |
| `tsconfig.build.json` 的 `paths`                               | 告诉 TS / api-extractor 内部包怎么解析（目标不带 `.ts` 扩展名）             |

> `bundleTypes` 依赖 `@microsoft/api-extractor`（已在 devDependencies），它把
> `dist/l-forge/index.d.ts` 里的 `export * from '../components'` 等引用全部内联，
> 最终产物里不会残留任何 `@l-forge/*` 裸模块名。

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```
