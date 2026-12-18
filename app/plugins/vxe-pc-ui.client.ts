// vxe-pc-ui 提供 vxe-grid 的 tooltip / loading 等运行时组件
// CSS 需全量引入（CSS 变量集中在 es/style.css，官方未提供按需变量文件），JS 按需只引 ui 与 tooltip
import { defineNuxtPlugin } from "#app"
import "vxe-pc-ui/es/style.css"
import "vxe-pc-ui/es/ui"
import "vxe-pc-ui/es/tooltip"

export default defineNuxtPlugin(() => {})
