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
    },

    // {
    //     path: "/crud",
    //     name: "crud",
    //     meta: { layout: "nav", title: "CRUD", icon: "mdi:database-edit-outline" },
    //     component: () => import("@/views/crud/list.vue")
    // },
    // {
    //     path: "/crud/add",
    //     meta: { layout: "nav", title: "CRUD新增", icon: "mdi:plus", menu: { visible: false, activePath: "/crud" } },
    //     component: () => import("@/views/crud/add.vue")
    // },

    {
        path: "/crud",
        meta: { layout: "nav", title: "CRUD", icon: "mdi:database-edit-outline" },
        children: [
            {
                path: "",
                name: "crud",
                meta: { title: "CRUD", icon: "mdi:database-search-outline", menu: { visible: false } },
                component: () => import("@/views/crud/list.vue")
            },
            {
                path: "add",
                name: "crud-single-add",
                meta: { title: "CRUD新增 (单例)", icon: "ep:plus", menu: { visible: false, activePath: "/crud" } },
                component: () => import("@/views/crud/edit.vue")
            },
            {
                path: "add/:timestamp",
                name: "crud-multiple-add",
                meta: { title: "CRUD新增 (多例)", icon: "ep:circle-plus", menu: { visible: false, activePath: "/crud" } },
                component: () => import("@/views/crud/edit.vue")
            },
            {
                path: "view/:id",
                name: "crud-view",
                meta: { title: "CRUD查看", icon: "ep:document", menu: { visible: false, activePath: "/crud" } },
                component: () => import("@/views/crud/edit.vue")
            },
            {
                path: "edit/:id",
                name: "crudEdit",
                meta: { title: "CRUD编辑", icon: "ep:edit", menu: { visible: false, activePath: "/crud" } },
                component: () => import("@/views/crud/edit.vue")
            }
        ]
    }

    // {
    //     path: "/nestedRoute",
    //     name: "nestedRoute",
    //     meta: { layout: "nav", title: "多级路由", icon: "mdi:source-branch" },
    //     component: () => import("@/views/nestedRoute/index.vue"),
    //     children: [
    //         {
    //             path: "level-one",
    //             meta: { title: "第二级路由", icon: "mdi:arrow-down-right" },
    //             component: () => import("@/views/nestedRoute/level-one.vue"),
    //             children: [
    //                 {
    //                     path: "level-two",
    //                     meta: { title: "第三级路由 1", icon: "mdi:numeric-2-circle" },
    //                     component: () => import("@/views/nestedRoute/level-two.vue")
    //                 },
    //                 {
    //                     path: "level-three",
    //                     meta: { title: "第三级路由 2", icon: "mdi:numeric-3-circle" },
    //                     component: () => import("@/views/nestedRoute/level-two.vue")
    //                 },
    //                 {
    //                     path: "level-four",
    //                     meta: { title: "第三级路由 3", icon: "mdi:numeric-4-circle", menu: { visible: false } },
    //                     component: () => import("@/views/nestedRoute/level-two.vue")
    //                 },
    //                 {
    //                     path: "level-five",
    //                     meta: { title: "第三级路由 4", icon: "mdi:numeric-5-circle" },
    //                     component: () => import("@/views/nestedRoute/level-two.vue")
    //                 }
    //             ]
    //         },
    //         {
    //             path: "level-one-2",
    //             meta: { title: "第二级路由 2", icon: "mdi:arrow-down-right" },
    //             component: () => import("@/views/nestedRoute/level-one.vue"),
    //             children: [
    //                 {
    //                     path: "level-two-2",
    //                     meta: { title: "第三级路由 1", icon: "mdi:numeric-2-circle", menu: { visible: false, activePath: "/nestedRoute/level-one-2" } },
    //                     component: () => import("@/views/nestedRoute/level-two.vue")
    //                 }
    //             ]
    //         }
    //     ]
    // }
]

const routesConfig = [...baseRoutes, ...navRoutes]

export default <RouterConfig>{ routes: _routes => routesConfig }
