# vxe-table 接入与全局配置说明

> 本文基于 **lumos-lab 当前实际接入状态**整理，源头参考 `project-ERP/docs/vxe-table全局配置说明.md`，已剔除 ERP 特定内容、纠正过期结论，并补充 `grid.size` 与 `table.size` 的实测差异。
> 记录日期：2026-12-18

## 记录信息（源码核对基准）

| 项目 | 值 |
| --- | --- |
| vxe-table | 4.24.16 |
| vxe-pc-ui | 4.21.30 |
| @vxe-ui/core | 4.5.18 |
| vxe-table-nuxt | 1.0.2 |
| Nuxt / Vue | 4.4.x / 3.5.x |

> 文中源码路径与字段均以该版本为准；升级依赖后请重新核对 `node_modules` 对应文件。

---

## 一、本项目接入了什么

| 文件 | 作用 |
| --- | --- |
| `package.json` | devDependencies：`vxe-table`、`vxe-pc-ui`、`vxe-table-nuxt`；dependencies：`@vxe-ui/core` |
| `nuxt.config.ts` | `modules` 注册 `vxe-table-nuxt`；`vxeTableSetting.globalConfig` 配置全局样式 |
| `app/plugins/vxe-pc-ui.client.ts` | 引入 vxe-pc-ui 的全量 CSS + `es/ui`（配置初始化）+ `es/tooltip`（tooltip 组件） |
| `app/views/vxeTable/index.vue` | 独立示例页（基础表格 + 树形表格），路由 `/vxeTable` |

**与 el-table 的边界**：vxe 只用于独立页面，不与现有 `el-table` 页面（`crud`、`report`）混用；`el-custom-table-column` 仅作用于 el-table，不适用于 vxe。

---

## 二、vxe-table-nuxt 模块做了什么

模块源码：`node_modules/vxe-table-nuxt/dist/module.mjs`

| 行为 | 说明 |
| --- | --- |
| 注入样式 | `includeStyles` 默认 `true`，自动把 `vxe-table/lib/style.css` push 进 `nuxt.options.css` |
| 全局注册组件 | `global` 默认 `true`：通过运行时插件 `app.use(VxeUITable)` 注册全部组件，所以模板里可直接写 `<vxe-grid>` / `<vxe-table>`，无需 import |
| 传递配置 | 把 `nuxt.config` 的 `vxeTableSetting` 挂到 `runtimeConfig.public`，插件里调用 `VxeUI.setConfig(globalConfig)` |
| 按需注册 | 若显式设 `global: false`，则通过 `components:extend` 钩子把 5 个组件交给 Nuxt 自动导入（`components.d.ts` 会出现 VxeGrid 等条目） |

模块可配置项（其余字段会被忽略）：

```ts
vxeTableSetting: {
    global?: boolean          // 是否全局注册组件，默认 true
    includeStyles?: boolean   // 是否自动注入 vxe-table 样式，默认 true
    globalConfig?: Pick<VxeGlobalConfig, "table" | "grid" | "toolbar" | "emptyCell" | "zIndex">
}
```

---

## 三、globalConfig 支持哪些参数

### 顶层只有 5 个 key

```ts
globalConfig: {
    table?: VxeTableGlobalConfig
    grid?: VxeGridGlobalConfig
    toolbar?: VxeToolbarGlobalConfig
    emptyCell?: string   // 空单元格占位符，默认全角空格
    zIndex?: number
}
```

### 1. table（字段最多）

本项目实际用到的字段：

| 字段 | 值 | 说明 |
| --- | --- | --- |
| `border` | `true` | 显示边框 |
| `stripe` | `true` | 斑马纹 |
| `align` / `headerAlign` | `"center"` | 列内容 / 表头居中 |
| `showOverflow` | `"tooltip"` | 溢出省略 + vxe tooltip（依赖 vxe-pc-ui，见第五节） |
| `size` | `"mini"` | 尺寸，**只对裸 `<vxe-table>` 生效**，见第四节 |
| `treeConfig.hasChild` / `childrenField` | `"hasChildren"` / `"children"` | 树形字段约定 |
| `rowConfig.isCurrent` / `isHover` | `true` | 当前行 / 悬浮行高亮 |

其余可用字段（源码 `node_modules/vxe-table/packages/ui/index.ts` 的 `VxeUI.setConfig({...})` 是权威清单）：

- 外观：`fit`、`round`、`showHeader`、`animat`、`autoResize`、`emptyText`、`minHeight`、`resizeInterval`
- 行/单元格：`cellConfig`、`headerCellConfig`、`footerCellConfig`、`currentRowConfig`、`currentColumnConfig`
- 列/排序/筛选：`columnConfig`、`sortConfig`、`filterConfig`、`floatingFilterConfig`
- 勾选/拖拽/列宽：`checkboxConfig`、`radioConfig`、`rowDragConfig`、`columnDragConfig`、`resizableConfig`
- 提示：`tooltipConfig`、`headerTooltipConfig`、`footerTooltipConfig`
- 编辑/校验：`editConfig`、`validConfig`
- 展开/聚合：`expandConfig`、`aggregateConfig`
- 右键菜单/自定义列：`menuConfig`、`customConfig`（`customConfig` 默认用 localStorage 存列配置）
- 导入导出打印：`importConfig`、`exportConfig`、`printConfig`
- 鼠标/键盘/选区/剪贴板/查找替换：`mouseConfig`、`keyboardConfig`、`areaConfig`、`clipConfig`、`fnrConfig`
- 虚拟滚动/滚动条/撤销重做：`virtualXConfig`、`virtualYConfig`、`scrollbarConfig`、`undoRedoHistoryConfig`

### 2. grid

`vxe-grid` 的大部分 props 继承自 table（源码 `es/grid/src/props.js` 里先 `...tableComponenProps` 再覆盖少数 grid 专属项），所以 `border` / `stripe` / `align` / `showOverflow` 写在 `table` 下即可全局作用于 grid。

**但 `size` 是例外**，见第四节。

grid 专属配置：

```ts
grid: {
    size?: string,
    layouts?: string[],
    formConfig?: { enabled: boolean },
    pagerConfig?: { enabled: boolean },
    toolbarConfig?: { enabled: boolean },
    proxyConfig?: { enabled: boolean, response?: { list?: string, total?: string } }
}
```

### 3. toolbar

主要用 `size`、`import`、`export`、`buttons`；工具栏按钮还支持 `loading` / `refresh` / `custom` / `zoom` / `perfect`。

---

## 四、`size` 为什么只配 `table.size` 不生效（实测结论）

### 现象

只在 `globalConfig.table` 里写 `size: "mini"`，`vxe-grid` 行高仍是默认 48px。

### 原因（源码）

```js
// node_modules/vxe-table/es/grid/src/props.js
const gridComponeProps = {
    ...tableComponenProps,   // 继承 table 的全部 props
    ...
    size: {
        type: String,
        default: () => getConfig().grid.size || getConfig().size  // 只读 grid.size / 全局 size
    }
}
```

而裸表格的默认值是：

```js
// node_modules/vxe-table/es/table/src/props.js
size: { default: () => getConfig().table.size || getConfig().size }
```

`vxe-grid` 渲染内部 `<vxe-table>` 时会把自身解析出的 `size` 透传下去（`es/grid/src/grid.js` 的 `computeTableExtendProps`，只要值不为 `undefined` 就转发），于是内部 table 自己的 `table.size` 默认值被顶掉，最终不生成 `size--*` 类。

### 实测数据

| 配置 | gridProp.size | tableProp.size | 表格类名 | 行高 / 表头高 |
| --- | --- | --- | --- | --- |
| 只配 `table.size: "mini"` | 空 | 空 | 无 `size--mini` | 48px / 48px |
| `<vxe-grid size="mini">` | mini | mini | 含 `size--mini` | 36px / 36px |
| `grid.size: "mini"` | mini | mini | 含 `size--mini` | 36px / 36px |

### 结论

- 全局改 `vxe-grid` 尺寸：写 `globalConfig.grid.size`
- 全局改裸 `<vxe-table>` 尺寸：写 `globalConfig.table.size`
- 单页覆盖：直接 `<vxe-grid size="mini">`，优先级高于全局

本项目两处都写了 `"mini"`，互不干扰（grid 影响表格 + toolbar/pager 等 grid 级布局，table 兜底裸表格场景）。

---

## 五、vxe-pc-ui 依赖与按需引入（踩坑记录）

### 1. 为什么必须装 vxe-pc-ui

vxe-table 的很多运行时能力通过 `VxeUI.getComponent('Xxx')` 动态获取 vxe-pc-ui 组件，**未注册时静默失效、不报错**：

| 功能 | 依赖组件 |
| --- | --- |
| `showOverflow: "tooltip"` 的浮层 | `VxeTooltip` |
| `:loading` 遮罩 | `VxeLoading` |
| grid 搜索表单 | `VxeForm` |
| grid 分页 | `VxePager` |
| 自定义列面板 | `VxeModal` / `VxeDrawer` / `VxeNumberInput` 等 |
| 导出导入面板 / 筛选面板 | `VxeModal` / `VxeSelect` / `VxeScrollbar` 等 |

本项目示例页的加载态用 Element Plus 的 `v-loading` 指令，未引入 `VxeLoading`，所以不要用 `:loading`。

### 2. 当前引入方式

```ts
// app/plugins/vxe-pc-ui.client.ts
import { defineNuxtPlugin } from "#app"
import "vxe-pc-ui/es/style.css"   // CSS 全量：变量与所有组件样式都在这里，官方无独立变量文件
import "vxe-pc-ui/es/ui"          // 配置初始化，必须（否则 getConfig().tooltip 为 undefined，白屏）
import "vxe-pc-ui/es/tooltip"     // 按需注册 tooltip

export default defineNuxtPlugin(() => {})
```

要点：

1. **CSS 只能全量**：`es/tooltip/style.css` 依赖的 `--vxe-ui-tooltip-dark-*` 等变量定义在全量 `es/style.css` 的 `:root` 里，按需引样式会丢背景色（全量约 536KB，gzip ≈ 78KB）。
2. **必须引 `es/ui`**：只引组件不引 ui，`getConfig().tooltip` 为 `undefined`，渲染时报 `Cannot read properties of undefined (reading 'size')`。
3. **import 即注册**：组件模块被 import 就会执行 `VxeUI.component(...)`，不需要 `app.component`。
4. 按需 JS 只多约 10KB gzip，所以"CSS 全量 + JS 按需"是性价比最高的组合。

### 3. showOverflow 三种模式

| 取值 | 效果 | 需要 vxe-pc-ui |
| --- | --- | --- |
| `"ellipsis"` | 仅省略号 | 否 |
| `"title"` | 省略号 + 浏览器原生 title | 否 |
| `"tooltip"` | 省略号 + vxe 浮层 | **是** |

本项目用 `"tooltip"`，因此必须保留上面的插件文件。

---

## 六、怎么用

### 1. 全局配置（已生效）

见 `nuxt.config.ts` 的 `vxeTableSetting.globalConfig`。

### 2. 组件级覆盖

```vue
<vxe-grid :border="false" :stripe="false" size="mini" />
```

组件 prop 优先级高于全局配置。

### 3. 读取当前全局配置

```ts
import { VxeUI } from "vxe-table"
const tableConfig = VxeUI.getConfig("table")
const allConfig = VxeUI.getConfig()
```

