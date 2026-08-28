<script setup lang="ts">
import type { RouteRecordRaw } from "vue-router"

defineOptions({ name: "NavMenuItem" })

const props = withDefaults(
    defineProps<{
        routes: readonly RouteRecordRaw[]
        parentPath?: string
    }>(),
    { parentPath: "" }
)

const getPath = (path: string) => {
    if (path.startsWith("/")) return path
    return `${props.parentPath}/${path}`.replace(/\/+/g, "/")
}

interface MenuMeta {
    visible?: boolean
}

const getMenu = (route: RouteRecordRaw) => (route.meta as { menu?: MenuMeta } | undefined)?.menu
const isMenuVisible = (route: RouteRecordRaw) => getMenu(route)?.visible !== false
const hasVisibleChildren = (route: RouteRecordRaw) => route.children?.some(isMenuVisible) ?? false
const visibleMenuRoutes = computed(() => props.routes.filter(isMenuVisible))
</script>

<template>
    <template v-for="route in visibleMenuRoutes" :key="getPath(route.path)">
        <el-sub-menu v-if="hasVisibleChildren(route)" :index="getPath(route.path)">
            <template #title>
                <el-icon v-if="route.meta?.icon"><Icon :name="String(route.meta.icon)" /></el-icon>
                <span>{{ route.meta?.title || route.name }}</span>
            </template>

            <navMenuItem :routes="route.children || []" :parent-path="getPath(route.path)" />
        </el-sub-menu>

        <el-menu-item v-else :index="getPath(route.path)">
            <el-icon v-if="route.meta?.icon"><Icon :name="String(route.meta.icon)" /></el-icon>
            <span>{{ route.meta?.title || route.name }}</span>
        </el-menu-item>
    </template>
</template>
