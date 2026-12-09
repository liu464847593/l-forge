# l-forge

基于 **Vue 3 + Element Plus + TypeScript** 的中后台组件与工具库，以 pnpm monorepo 组织，构建后以**单包** `l-forge` 发布。

- 组件前缀统一为 `Mo`（`MoListView` / `MoForm` / `MoDialog` / `MoFormGenerate`）
- 只发布 `l-forge` 一个包，内部子包 `@l-forge/components` / `@l-forge/hooks` / `@l-forge/utils` 在构建时内联进产物
- `vue` / `element-plus` / `@element-plus/icons-vue` 作为 peerDependencies，由使用方提供

## 目录结构

```
l-forge
├── packages
│   ├── l-forge          # 唯一发布包（入口 / 打包配置 / 类型合并）
│   ├── components       # 组件（private）
│   │   ├── dialog       # MoDialog
│   │   ├── form         # MoForm
│   │   ├── formGenerate # MoFormGenerate
│   │   └── listView     # MoListView
│   ├── hooks            # useDialog 等组合式函数（private）
│   └── utils            # isEmpty / isNotEmpty 等工具（private）
├── play                 # 本地调试应用（vite dev）
└── package.json         # 根脚本、工作区配置
```

## 环境要求

- Node.js `^22.18.0 || >=24.12.0`
- pnpm `10.6.5`（`packageManager` 已声明，corepack 开启后会自动切换）

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动本地调试应用（play 目录，默认入口 play/src/App.vue）
pnpm dev
# 访问 http://localhost:5173
```

`play` 采用「按路径加载页面」的方式：`play/src/App.vue` 是默认入口，
访问 `/ListView` 即加载 `play/src/ListView.vue`（文件名与路由一一对应）。
新增示例页只需在 `play/src/` 下新建同名 `.vue` 文件，无需改路由配置。
