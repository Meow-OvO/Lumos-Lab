<script setup>
import navTabs from "./nav/navTabs.vue"
import navMenuItem from "./nav/navMenuItem.vue"
import navBreadcrumb from "./nav/navBreadcrumb.vue"
import { navRoutes } from "@/router.options"

const navTabStore = useNavTabStore()
const route = useRoute()
const router = useRouter()

const menuCollapse = ref(false)
const activeMenuPath = computed(() => route.meta?.menu?.activePath || route.path)

const currentPageActive = ref(true)
const reloadCurrentPage = () => {
    currentPageActive.value = false
    nextTick(() => (currentPageActive.value = true))
}

const menuCollapseing = ref(false)
watch(menuCollapse, () => {
    menuCollapseing.value = true
    setTimeout(() => (menuCollapseing.value = false), 200)
})
</script>

<template>
    <el-container class="layout-container-demo">
        <el-aside width="auto" class="nav-aside overflow-hidden h-[100vh] bg-[#fff] pt-[0px]">
            <div class="logo-img-container overflow-hidden" :class="menuCollapse ? 'w-[64px]' : 'w-[200px]'">
                <img src="@/assets/imgs/logo.jpg" class="logo-img w-full" />
            </div>
            <div class="flex-1">
                <el-scrollbar :class="menuCollapseing && 'menu-scrollbar-transition'" :height="menuCollapse ? 'calc(100vh - 64px)' : 'calc(100vh - 200px)'">
                    <el-menu class="w-[200px]" :collapse="menuCollapse" router :default-active="activeMenuPath">
                        <navMenuItem :routes="navRoutes" />
                    </el-menu>
                </el-scrollbar>
            </div>
        </el-aside>

        <el-container>
            <el-header class="bg-white">
                <el-row class="h-full" align="middle" justify="space-between">
                    <el-row align="middle">
                        <el-icon size="24px" v-if="!menuCollapse" @click="menuCollapse = true"><Fold /></el-icon>
                        <el-icon size="24px" v-if="menuCollapse" @click="menuCollapse = false"><Expand /></el-icon>

                        <navBreadcrumb class="leading-4" />
                    </el-row>

                    <el-row>
                        <full-screen-button></full-screen-button>

                        <Icon name="material-symbols:logout-rounded" class="ml-4 cursor-pointer" :size="20" @click="router.push('/')" />
                    </el-row>
                </el-row>
            </el-header>

            <el-row class="nav-tab-container">
                <navTabs ref="navTabsRef" class="flex-1" @tab-refresh="reloadCurrentPage" />

                <el-row justify="center" align="middle" class="px-3">
                    <Icon class="mr-2 cursor-pointer" name="mage:reload" @click="reloadCurrentPage" />

                    <el-dropdown trigger="click" :popper-options="{ modifiers: [{ name: 'preventOverflow', options: { padding: 2 } }] }">
                        <Icon class="cursor-pointer" name="mage:chevron-down" />

                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item @click="reloadCurrentPage">
                                    <Icon name="mdi:refresh" class="mr-1" />
                                    <span>刷新当前</span>
                                </el-dropdown-item>
                                <el-dropdown-item
                                    :disabled="navTabStore.cachedTabs.length <= 1 && route.path === navTabStore.homeTabPath"
                                    @click="navTabStore.tabsRemove(route)"
                                >
                                    <Icon name="mdi:close" class="mr-1" />
                                    <span>关闭当前</span>
                                </el-dropdown-item>
                                <el-dropdown-item :disabled="navTabStore.cachedTabs.length <= 1" divided @click="navTabStore.tabsRemoveOthers">
                                    <Icon name="mdi:close-circle-outline" class="mr-1" />
                                    <span>关闭其他</span>
                                </el-dropdown-item>
                                <el-dropdown-item :disabled="!navTabStore.hasTabsLeft" @click="navTabStore.tabsRemoveLeft()">
                                    <Icon name="mdi:arrow-left" class="mr-1" />
                                    <span>关闭左侧</span>
                                </el-dropdown-item>
                                <el-dropdown-item :disabled="!navTabStore.hasTabsRight" @click="navTabStore.tabsRemoveRight()">
                                    <Icon name="mdi:arrow-right" class="mr-1" />
                                    <span>关闭右侧</span>
                                </el-dropdown-item>
                                <el-dropdown-item
                                    :disabled="navTabStore.cachedTabs.length <= 1 && route.path === navTabStore.homeTabPath"
                                    divided
                                    @click="navTabStore.tabsRemoveAll()"
                                >
                                    <Icon name="mdi:close-circle" class="mr-1" />
                                    <span>关闭所有</span>
                                </el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </el-row>
            </el-row>

            <main>
                <el-scrollbar class="main-content-scroll-container">
                    <slot v-if="currentPageActive" />
                </el-scrollbar>
            </main>
        </el-container>
    </el-container>
</template>

<style scoped>
.main-content-scroll-container {
    height: calc(100vh - 100px);
}

.nav-aside {
    border-right: solid 1px var(--el-menu-border-color);
}

.logo-img-container {
    transition: width 0.2s;
    aspect-ratio: 1 / 1;
    border-bottom: solid 1px var(--el-menu-border-color);
}

.logo-img {
    /* transition: width 0.2s; */
    transform: scale(1.5);
}

.menu-scrollbar-transition :deep(.el-scrollbar__wrap.el-scrollbar__wrap--hidden-default) {
    transition: height 0.2s;
}

/* 覆盖 el-menu 折叠动画的时长，例如改为 0.2 秒 */
.el-collapse-transition-leave-active,
.el-collapse-transition-enter-active {
    transition: 0.2s all ease-in-out !important;
}

/* 覆盖侧边栏宽度变化的动画时长 */
.horizontal-collapse-transition {
    transition: 0.2s all ease-in-out !important;
}

/* ==================== 菜单容器 ==================== */
.el-menu.el-menu {
    /* background-color: #1e293b; */
    border-right: none;
}

/* ==================== 菜单项 ==================== */
/* .el-menu .el-menu-item {
    color: #cbd5e1;
}

.el-menu .el-menu-item:hover {
    background-color: #334155;
    color: #ffffff;
} */

.el-menu :deep(.el-menu-item.is-active) {
    background: var(--el-color-primary);
    /* background: linear-gradient(135deg, #3b82f6, #2563eb); */
    color: #ffffff;
}

.el-menu :deep(.el-menu-item.is-active .el-icon) {
    color: #ffffff;
}

/* ==================== 子菜单 ==================== */
/* .el-menu .el-sub-menu .el-sub-menu__title {
    color: #cbd5e1;
}

.el-menu .el-sub-menu .el-sub-menu__title:hover {
    background-color: #334155;
    color: #ffffff;
}

.el-menu .el-sub-menu.is-opened > .el-sub-menu__title {
    color: #ffffff;
} */

/* ==================== 菜单组标题 ==================== */
/* .el-menu .el-menu-item-group__title {
    color: #64748b;
} */

/* ==================== 折叠模式下的弹出菜单 ==================== */
/* .el-menu--popup.el-menu--popup {
    background-color: #1e293b;
}

.el-menu--popup .el-menu-item {
    color: #cbd5e1;
}

.el-menu--popup .el-menu-item:hover {
    background-color: #334155;
    color: #ffffff;
}

.el-menu--popup .el-menu-item.is-active {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: #ffffff;
} */

.nav-tab-container {
    border-top: 1px solid #cbd5e1;
    border-bottom: 1px solid #cbd5e1;
    background: #fff;
}

/* .layout-container-demo .el-header {
    position: relative;
    background-color: var(--el-color-primary-light-7);
    color: var(--el-text-color-primary);
}
.layout-container-demo .el-aside {
    color: var(--el-text-color-primary);
    background: var(--el-color-primary-light-8);
}
.layout-container-demo .el-menu {
    border-right: none;
}
.layout-container-demo .el-main {
    padding: 0;
}
.layout-container-demo .toolbar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    right: 20px;
} */
</style>
