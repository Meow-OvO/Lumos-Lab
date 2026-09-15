<script setup lang="ts">
import type { BreadcrumbItem } from "@/stores/breadcrumb"

const route = useRoute()
const breadcrumbStore = useBreadcrumbStore()

const autoBreadcrumbs = computed<BreadcrumbItem[]>(() =>
    lo_uniqBy(
        route.matched.filter(item => item.meta.breadcrumb !== false && typeof item.meta.title === "string" && item.meta.title),
        item => item.meta.title
    ).map(item => ({
        title: String(item.meta.title),
        path: item.path,
        clickable: (item.meta.breadcrumb as { clickable?: boolean } | undefined)?.clickable !== false
    }))
)

const breadcrumbs = computed(() => breadcrumbStore.itemsByPath[route.path] || autoBreadcrumbs.value)
</script>

<template>
    <el-breadcrumb v-if="breadcrumbs.length" class="ml-4" separator="/">
        <el-breadcrumb-item
            v-for="(item, index) in breadcrumbs"
            :key="`${item.title}-${item.path || index}`"
            :to="index < breadcrumbs.length - 1 && item.clickable !== false ? item.path : undefined"
        >
            {{ item.title }}
        </el-breadcrumb-item>
    </el-breadcrumb>
</template>

<style scoped>
.el-breadcrumb {
    line-height: 16px;
}
</style>
