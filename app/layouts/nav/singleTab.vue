<script setup lang="ts">
import type { NavTab } from "@/stores/navTab"

const route = useRoute()

const emits = defineEmits<{
    tabClick: [tab: NavTab]
    tabClose: [tab: NavTab]
}>()

const props = withDefaults(defineProps<{ tab: NavTab; closeable?: boolean }>(), { closeable: true })
</script>

<template>
    <div class="tab-item" :class="{ active: props.tab.path === route.path, 'tab-item-hover': props.closeable }" @click="emits('tabClick', props.tab)">
        <Icon v-if="props.tab.icon" :name="props.tab.icon" class="page-icon" size="14" />

        <span class="leading-none">{{ props.tab.title }}</span>

        <Icon name="material-symbols:close-rounded" class="close-icon" @click.stop="props.closeable && emits('tabClose', props.tab)" />
    </div>
</template>

<style scoped>
.tab-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    height: 28px;
    padding: 0 10px 0 14px;
    border-radius: 4px;
    color: #303133;
    background-color: var(--el-color-info-light-9);
    white-space: nowrap;
    cursor: pointer;
    transition:
        background-color 0.3s ease,
        color 0.3s ease;
    font-size: 12px;
}

.tab-item.active {
    color: #fff;
    background-color: var(--el-color-primary);
}

.page-icon {
    opacity: 1;
    width: 14px;
    height: 14px;
}

.close-icon {
    opacity: 0;
    transition: opacity 0.3s ease;
    width: 12px;
    height: 12px;
}

.tab-item-hover:hover .close-icon {
    opacity: 1;
}
</style>
