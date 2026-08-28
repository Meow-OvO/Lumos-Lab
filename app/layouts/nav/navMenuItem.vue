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

interface NavMenuMeta {
    label?: string
    icon?: string
    visible?: boolean
}

const getMenuMeta = (route: RouteRecordRaw): NavMenuMeta | undefined => (route.meta as { menu?: NavMenuMeta } | undefined)?.menu
const getMenuIcon = (route: RouteRecordRaw) => getMenuMeta(route)?.icon || ""
const isMenuVisible = (route: RouteRecordRaw) => getMenuMeta(route)?.visible !== false
const hasVisibleChildren = (route: RouteRecordRaw) => route.children?.some(isMenuVisible) ?? false
const visibleMenuRoutes = computed(() => props.routes.filter(isMenuVisible))
</script>

<template>
    <template v-for="route in visibleMenuRoutes" :key="getPath(route.path)">
        <el-sub-menu v-if="route.children?.length && hasVisibleChildren(route)" :index="getPath(route.path)">
            <template #title>
                <el-icon v-if="getMenuIcon(route)"><Icon :name="getMenuIcon(route)" /></el-icon>
                <span>{{ getMenuMeta(route)?.label || route.name }}</span>
            </template>

            <navMenuItem :routes="route.children" :parent-path="getPath(route.path)" />
        </el-sub-menu>

        <el-menu-item v-else-if="!route.children?.length" :index="getPath(route.path)">
            <el-icon v-if="getMenuIcon(route)"><Icon :name="getMenuIcon(route)" /></el-icon>
            <span>{{ getMenuMeta(route)?.label || route.name }}</span>
        </el-menu-item>
    </template>
</template>
