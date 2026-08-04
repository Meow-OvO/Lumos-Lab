import { defineNuxtPlugin } from "#app"
import ElementPlus, { ElButton, ElCard } from "element-plus"
import zhCn from "element-plus/es/locale/lang/zh-cn"

export default defineNuxtPlugin(nuxtApp => {
    // nuxtApp.vueApp.use(ElementPlus, {
    //     locale: zhCn,
    //     size: "default"
    // })
    // ElButton.setPropsDefaults({ type: "primary", size: "small" })

    ElCard.setPropsDefaults({ shadow: "never " })
})
