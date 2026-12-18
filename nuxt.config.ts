// https://nuxt.com/docs/api/configuration/nuxt-config

import dayjs from "dayjs"

const getLodashAutoImports = (methods: string[]) => methods.map(method => [method, `lo_${method}`])
const lodashAutoImports = ["cloneDeep", "debounce", "throttle", "get", "set", "omit", "omitBy", "isUndefined", "groupBy", "random", "uniqBy"]

export default defineNuxtConfig({
    compatibilityDate: "2026-06-11",
    ssr: false,
    devtools: { enabled: true },
    modules: [
        "@nuxtjs/tailwindcss",
        "@pinia/nuxt",
        "pinia-plugin-persistedstate/nuxt",
        "@hypernym/nuxt-anime",
        "@nuxt/icon",
        "@formkit/auto-animate",
        "@element-plus/nuxt",
        "vxe-table-nuxt",
        ["unplugin-auto-import/nuxt", { dts: "./types/lodash-global.d.ts", imports: [{ "lodash-es": getLodashAutoImports(lodashAutoImports) }] }]
    ],
    devServer: { port: 4060 },
    elementPlus: { icon: "", defaultLocale: "zh-cn", globalConfig: { size: "default" } },
    // vxe-table 全局配置：仅对 vxe-grid / vxe-table 生效，不影响 element-plus 表格
    vxeTableSetting: {
        globalConfig: {
            // vxe-grid 的 size 只读 grid.size（不读 table.size），需要单独配置
            grid: { size: "mini" },
            table: {
                border: true,
                stripe: true,
                align: "center",
                headerAlign: "center",
                showOverflow: "tooltip",
                size: "mini",
                treeConfig: { hasChild: "hasChildren", childrenField: "children" },
                rowConfig: { isCurrent: true, isHover: true }
            }
        }
    },
    app: { head: { title: "Lumos Lab" }, baseURL: "/Lumos-Lab/" },
    css: ["@/assets/style/index.css", "ol/ol.css"],
    runtimeConfig: { public: { buildTime: dayjs().format("YYYY-MM-DD HH:mm:ss") } },
    tailwindcss: {
        config: {
            content: ["./app/views/**/*.{vue,js,ts}"],
            corePlugins: { preflight: false }
        }
    },

    vite: {
        optimizeDeps: {
            include: [
                "@amap/amap-jsapi-loader", // CJS
                "@faker-js/faker",
                "@vue/devtools-core",
                "@vue/devtools-kit",
                "dayjs", // CJS
                "dayjs/plugin/*.js",
                "echarts",
                "lakelib",
                "@wangeditor/editor",
                "vxe-table"
            ]
        }
    }
})
