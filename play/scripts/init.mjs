import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// 以脚本所在位置定位项目目录，避免受 cwd 影响
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const app = join(root, 'src', 'App.vue')
const example = join(root, 'app.example.vue')

if (!existsSync(app)) {
  mkdirSync(dirname(app), { recursive: true }) // writeFileSync 不会自动创建父目录
  writeFileSync(app, readFileSync(example))
}
