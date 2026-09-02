<template>
    <!-- <NuxtRouteAnnouncer /> -->
    <!-- <NuxtWelcome /> -->
    <NuxtLayout :name="layoutName">
        <NuxtPage :page-key="route => route.path" :keepalive="{ include: navTabStore.keepAliveNameList }" />

        <NuxtLoadingIndicator />
    </NuxtLayout>
</template>

<script lang="ts" setup>
const route = useRoute()

// 根据当前页面的 meta 配置，获取布局名，默认返回 'default'
const layoutName = computed(() => route.meta.layout || "default")

const navTabStore = useNavTabStore()
</script>

<style scoped></style>
