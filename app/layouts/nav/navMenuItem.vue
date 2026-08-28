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
</script>

<template>
    <template v-for="route in routes" :key="getPath(route.path)">
        <el-sub-menu v-if="route.children?.some(child => child.meta?.menu?.visible !== false)" :index="getPath(route.path)">
            <template #title>
                <el-icon v-if="route.meta?.menu?.icon"><Icon :name="String(route.meta.menu.icon)" /></el-icon>
                <span>{{ route.meta?.menu?.label || route.name }}</span>
            </template>

            <navMenuItem :routes="route.children" :parent-path="getPath(route.path)" />
        </el-sub-menu>

        <el-menu-item v-else-if="route.meta?.menu?.visible !== false" :index="getPath(route.path)">
            <el-icon v-if="route.meta?.menu?.icon"><Icon :name="String(route.meta.menu.icon)" /></el-icon>
            <span>{{ route.meta?.menu?.label || route.name }}</span>
        </el-menu-item>
    </template>
</template>
