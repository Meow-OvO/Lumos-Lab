import type { RouterConfig } from "@nuxt/schema"
import type { RouterOptions } from "vue-router"

const baseRoutes = [
    { path: "/", component: () => import("@/views/index.vue") },
    { path: "/about", meta: { layout: "nav" }, component: () => import("@/views/about.vue") },
    { path: "/openLayers", meta: { layout: "nav" }, component: () => import("@/views/openLayers/index.vue") },
    { path: "/echarts", meta: { layout: "nav", title: "echarts" }, component: () => import("@/views/echarts/index.vue") }
    // { name: "environmentInfo", path: "/environmentInfo", meta: { layout: "nav" }, component: () => import("@/views/environmentInfo/index.vue") }
]

export const navRoutes = [
    // {
    //     path: "/home",
    //     name: "home",
    //     meta: { layout: "nav", title: "主页", icon: "ep:home-filled" },
    //     component: () => import("@/views/home/index.vue")
    // },
    {
        path: "/devNotes",
        name: "devNotes",
        meta: { layout: "nav", title: "开发手记", icon: "material-symbols:sticky-note-2-outline-rounded" },
        component: () => import("@/views/devNotes/index.vue")
    },
    {
        path: "/report",
        name: "report",
        meta: { layout: "nav", title: "数据报表", icon: "material-symbols-light:table-outline-sharp" },
        component: () => import("@/views/report/index.vue")
    },
    {
        path: "/millionDataEcharts",
        name: "millionDataEcharts",
        meta: { layout: "nav", title: "LTTB降采图形", icon: "mdi:chart-line" },
        component: () => import("@/views/millionDataEcharts/index.vue")
    },
    {
        path: "/amap",
        name: "amap",
        meta: { layout: "nav", title: "高德地图", icon: "famicons:paper-plane-outline" },
        component: () => import("@/views/amap/index.vue")
    },
    {
        path: "/lakelib",
        name: "lakelib",
        meta: { layout: "nav", title: "LakeLib", icon: "material-symbols:edit-square-outline" },
        component: () => import("@/views/lakelib/index.vue")
    },
    {
        path: "/wangeditor",
        name: "wangeditor",
        meta: { layout: "nav", title: "WangEditor", icon: "material-symbols:edit-note" },
        component: () => import("@/views/wangeditor/index.vue")
    }
]

const routesConfig = [...baseRoutes, ...navRoutes]

export default <RouterConfig>{ routes: _routes => routesConfig }
