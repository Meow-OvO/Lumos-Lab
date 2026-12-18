import type { RouteLocationNormalized } from "vue-router"

// import { navRoutes } from "@/router.options"

export interface NavTab {
    path: string
    name?: string
    keepAliveName?: string
    title?: string
    icon?: string
}

export const useNavTabStore = defineStore(
    "navTabStore",
    () => {
        const homeTabPath = ref("/devNotes")

        const router = useRouter()
        const currentRoute = computed(() => router.currentRoute.value)

        const cachedTabs = ref<NavTab[]>([])
        const keepAliveNameList = ref<string[]>([])
        // 标签的来源标签路径，仅当前会话有效，不参与持久化
        const tabOpeners = ref<Record<string, string>>({})

        const createNavTab = (route: RouteLocationNormalized): NavTab => ({
            path: route.path,
            name: typeof route.name === "string" ? route.name : undefined,
            keepAliveName: typeof route.meta.keepAliveName === "string" ? route.meta.keepAliveName : undefined,
            title: typeof route.meta.title === "string" ? route.meta.title : undefined,
            icon: typeof route.meta.icon === "string" ? route.meta.icon : undefined
        })

        const syncKeepAliveNameList = (tabs: NavTab[]) => {
            keepAliveNameList.value.splice(0, keepAliveNameList.value.length)

            tabs.forEach(tab => {
                const resolvedKeepAliveName = router.resolve(tab.path).meta.keepAliveName
                const name = tab.keepAliveName || (typeof resolvedKeepAliveName === "string" ? resolvedKeepAliveName : tab.name)
                if (typeof name !== "string" || !name) return

                if (!keepAliveNameList.value.includes(name)) keepAliveNameList.value.push(name)
            })
        }

        // 判断当前页左侧是否有标签
        const hasTabsLeft = computed(() => {
            const index = cachedTabs.value.findIndex(t => t.path === currentRoute.value.path)
            return index > 0 // 索引大于0说明左侧有标签
        })

        // 判断当前页右侧是否有标签
        const hasTabsRight = computed(() => {
            const index = cachedTabs.value.findIndex(t => t.path === currentRoute.value.path)
            return index !== -1 && index < cachedTabs.value.length - 1
        })

        const tabsAdd = (route: RouteLocationNormalized) => {
            const repeatedTab = cachedTabs.value.find(t => t.path === route.path)
            if (repeatedTab) {
                syncKeepAliveNameList(cachedTabs.value)
                return
            }

            // 新标签插入到当前标签右侧，而不是固定追加到末尾
            const currentIndex = cachedTabs.value.findIndex(t => t.path === currentRoute.value.path)
            const insertIndex = currentIndex >= 0 ? currentIndex + 1 : cachedTabs.value.length
            // 记录来源标签，仿 Chrome：关闭后回到打开它的页签
            if (currentIndex >= 0) tabOpeners.value[route.path] = currentRoute.value.path
            cachedTabs.value.splice(insertIndex, 0, createNavTab(route))
            syncKeepAliveNameList(cachedTabs.value)
        }

        // 仿 Chrome：页签一旦被切换到其他页签，来源记录即失效
        watch(
            () => currentRoute.value.path,
            (_path, prevPath) => {
                if (prevPath) delete tabOpeners.value[prevPath]
            }
        )

        const tabsUpdateTitle = (path: string, title: string) => {
            const targetTab = cachedTabs.value.find(tab => tab.path === path)
            if (!targetTab) return

            targetTab.title = title
        }

        const tabsUpdateCurrentTitle = (title: string) => tabsUpdateTitle(currentRoute.value.path, title)

        // const tabsRemove = (tab: RouteLocationNormalized) => {
        //     const index = cachedTabs.value.findIndex(t => t.path === tab.path)
        //     if (index !== -1) cachedTabs.value.splice(index, 1)
        // }

        const tabsRemove = (tab: Pick<NavTab, "path">) => {
            const index = cachedTabs.value.findIndex(t => t.path === tab.path)
            if (index === -1) return

            const isCurrent = currentRoute.value.path === tab.path

            let targetPath: string | null = null
            if (isCurrent) {
                // 未切换过页签时回到打开它的标签，否则按右邻 → 左邻 → 首页
                const openerPath = tabOpeners.value[tab.path]
                const openerTab = openerPath ? cachedTabs.value.find(t => t.path === openerPath) : undefined
                const nextTab = cachedTabs.value[index + 1]
                const prevTab = cachedTabs.value[index - 1]
                targetPath = openerTab?.path || nextTab?.path || prevTab?.path || homeTabPath.value
            }

            cachedTabs.value.splice(index, 1)
            delete tabOpeners.value[tab.path]
            syncKeepAliveNameList(cachedTabs.value)

            if (isCurrent && targetPath) router.push(targetPath)
        }

        // 先跳转再关闭当前标签，避免 tabsRemove 自动跳到相邻标签
        const currentTabCloseAndNavigateTo = async (targetPath: string) => {
            const tabPath = currentRoute.value.path
            await router.push(targetPath)
            tabsRemove({ path: tabPath })
        }

        const tabsRemoveOthers = (path = currentRoute.value.path) => {
            const index = cachedTabs.value.findIndex(t => t.path === path)

            if (index === -1) return

            const currentTab = cachedTabs.value[index]
            if (!currentTab) return

            cachedTabs.value.splice(0, cachedTabs.value.length, currentTab)
            syncKeepAliveNameList(cachedTabs.value)

            if (currentRoute.value.path !== path) router.push(path)
        }

        const tabsRemoveLeft = (path = currentRoute.value.path) => {
            const index = cachedTabs.value.findIndex(t => t.path === path)
            if (index !== -1) {
                const currentIndex = cachedTabs.value.findIndex(t => t.path === currentRoute.value.path)
                cachedTabs.value.splice(0, index)
                syncKeepAliveNameList(cachedTabs.value)

                if (currentIndex !== -1 && currentIndex < index) router.push(path)
            }
        }

        const tabsRemoveRight = (path = currentRoute.value.path) => {
            const index = cachedTabs.value.findIndex(t => t.path === path)
            if (index !== -1) {
                const currentIndex = cachedTabs.value.findIndex(t => t.path === currentRoute.value.path)
                cachedTabs.value.splice(index + 1)
                syncKeepAliveNameList(cachedTabs.value)

                if (currentIndex > index) router.push(path)
            }
        }

        const tabsRemoveAll = () => {
            const homeTab = router.resolve(homeTabPath.value) as RouteLocationNormalized
            cachedTabs.value.splice(0, cachedTabs.value.length, createNavTab(homeTab))
            syncKeepAliveNameList(cachedTabs.value)
            router.push(homeTab)
        }

        return {
            homeTabPath,
            cachedTabs,
            keepAliveNameList,
            hasTabsLeft,
            hasTabsRight,
            tabsAdd,
            tabsRemove,
            currentTabCloseAndNavigateTo,
            tabsRemoveAll,
            tabsRemoveOthers,
            tabsRemoveLeft,
            tabsRemoveRight,
            tabsUpdateTitle,
            tabsUpdateCurrentTitle
        }
    },
    {
        persist: { storage: piniaPluginPersistedstate.localStorage(), pick: ["cachedTabs", "keepAliveNameList"] }
    }
)
