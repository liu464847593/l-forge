import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import unpluginDts from 'unplugin-dts/vite'

/** 本包所在目录（vite 可能把配置重写到临时文件，目录不变） */
const dir = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  root: dir,
  plugins: [
    vue(),
    // renderColumnContent.vue 使用了 <script setup lang="tsx">
    vueJsx(),
    // 构建的同时产出类型声明（d.ts）
    unpluginDts({
      tsconfigPath: './tsconfig.build.json',
      // 显式指定 vue processor：自动探测依赖 include 里出现 ".vue" 字面量，
      // 这里 include 是目录通配，探测不到，必须手动指定
      processor: 'vue',
      // monorepo：入口根目录设为 packages/，三个子包的 d.ts 才会落在 dist 内
      // （dist/components、dist/hooks、dist/utils），入口在 dist/l-forge
      entryRoot: path.resolve(dir, '..'),
      // 用 api-extractor 把三个内部包的类型合并成单个 index.d.ts（自包含）
      bundleTypes: true,
      // 生成 types 入口文件（bundleTypes 开启时会自动开启）
      insertTypesEntry: true,
      // 用静态 import 而不是 import("...") 动态类型引用（bundleTypes 开启时自动开启）
      staticImport: true,
    }),
  ],
  resolve: {
    // 避免出现两份 vue 实例
    dedupe: ['vue'],
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 如需统一注入 element-plus 主题变量，可在此打开：
        // additionalData: `@use "@/styles/element-variables.scss" as *;`,
      },
    },
  },
  build: {
    target: 'es2020',
    sourcemap: true,
    // 库不压缩，压缩交给使用方的 bundler，便于排查问题
    minify: false,
    // 压缩css
    cssMinify: 'lightningcss',
    emptyOutDir: true,
    lib: {
      entry: path.resolve(dir, 'index.ts'),
      formats: ['es'],
      fileName: () => 'index.js',
      cssFileName: 'style',
    },
    rolldownOptions: {
      // 只外部化 peer 依赖；@l-forge/* 必须内联进产物（子包不单独发布）
      external: [/^vue$/, /^element-plus(\/.*)?$/, /^@element-plus\/icons-vue$/],
      // 关掉 rolldown 的插件耗时报告（默认 true 会打印 PLUGIN_TIMINGS）
      checks: {
        bundlerTimings: false,
      },
      output: {
        exports: 'named',
      },
    },
  },
})
