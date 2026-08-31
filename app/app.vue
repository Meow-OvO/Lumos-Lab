<template>
    <!-- <NuxtRouteAnnouncer /> -->
    <!-- <NuxtWelcome /> -->
    <NuxtLayout :name="layoutName">
        <NuxtPage :page-key="route => route.path" :keepalive="{ include: keepaliveTabsList }" />

        <NuxtLoadingIndicator />
    </NuxtLayout>
</template>

<script lang="ts" setup>
const route = useRoute()

// 根据当前页面的 meta 配置，获取布局名，默认返回 'default'
const layoutName = computed(() => route.meta.layout || "default")

const navTabStore = useNavTabStore()

const keepaliveTabsList = computed(() => navTabStore.cachedTabs.map(tab => tab.name).filter((name): name is string => !!name))
</script>

<style scoped></style>
