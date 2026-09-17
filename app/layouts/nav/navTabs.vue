<script setup lang="ts">
import type { NavTab } from "@/stores/navTab"
import singleTab from "./singleTab.vue"
import { useHorizontalScroll } from "@/composables/useHorizontalScroll"

const navTabStore = useNavTabStore()
const router = useRouter()
const route = useRoute()

const emits = defineEmits<{
    tabRefresh: []
}>()

const containerRef = ref<HTMLElement | null>(null)
const dropdownRef = ref<{ handleOpen: () => void } | null>(null)

interface VirtualReference {
    getBoundingClientRect: () => DOMRect
}

interface DragState {
    isDragging: boolean
    isReady: boolean
    draggedPath: string
    nearestPath: string
    startX: number
    startY: number
}

const DRAG_THRESHOLD = 5

const drag: DragState = reactive({
    isDragging: false,
    isReady: false,
    draggedPath: "",
    nearestPath: "",
    startX: 0,
    startY: 0
})

const contextMenu = reactive({
    x: 0,
    y: 0,
    tab: null as NavTab | null
})

const virtualReference: VirtualReference = {
    getBoundingClientRect: () => new DOMRect(contextMenu.x, contextMenu.y, 0, 0)
}

const getContextTabIndex = (tab: NavTab) => navTabStore.cachedTabs.findIndex(item => item.path === tab.path)

const openContextMenu = (event: MouseEvent, tab: NavTab) => {
    contextMenu.x = event.clientX
    contextMenu.y = event.clientY
    contextMenu.tab = tab
    dropdownRef.value?.handleOpen()
}

const runContextAction = (tab: NavTab, action: "refresh" | "close" | "others" | "left" | "right" | "all") => {
    if (action === "refresh" && tab.path === route.path) emits("tabRefresh")
    if (action === "close") navTabStore.tabsRemove(tab)
    if (action === "others") navTabStore.tabsRemoveOthers(tab.path)
    if (action === "left") navTabStore.tabsRemoveLeft(tab.path)
    if (action === "right") navTabStore.tabsRemoveRight(tab.path)
    if (action === "all") navTabStore.tabsRemoveAll()
}

const getSortBars = (): HTMLElement[] => {
    if (!containerRef.value) return []
    return Array.from(containerRef.value.querySelectorAll(".sort-base-bar")) as HTMLElement[]
}

const findClosestSortBar = (clientX: number, clientY: number): HTMLElement | null => {
    const bars = getSortBars()
    if (bars.length === 0) return null

    let closestBar = bars[0]
    if (!closestBar) return null

    let minDistance = Infinity

    for (const bar of bars) {
        const rect = bar.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const distance = Math.hypot(clientX - centerX, clientY - centerY)

        if (distance < minDistance) {
            minDistance = distance
            closestBar = bar
        }
    }

    return closestBar
}

const reorderTabs = () => {
    const list = navTabStore.cachedTabs
    const { nearestPath, draggedPath } = drag

    // 前置占位条：移到最前面
    if (nearestPath === "") {
        const moveIndex = list.findIndex(item => item.path === draggedPath)
        if (moveIndex === -1) return

        const [movedItem] = list.splice(moveIndex, 1)
        if (!movedItem) return

        list.unshift(movedItem)
        return
    }

    // 移到目标标签之后
    const moveIndex = list.findIndex(item => item.path === draggedPath)
    const targetIndex = list.findIndex(item => item.path === nearestPath)

    if (moveIndex === -1 || targetIndex === -1 || moveIndex === targetIndex) return

    const [movedItem] = list.splice(moveIndex, 1)
    if (!movedItem) return

    const newTargetIndex = moveIndex < targetIndex ? targetIndex - 1 : targetIndex
    list.splice(newTargetIndex + 1, 0, movedItem)
}

const startDrag = (e: MouseEvent, tabElement: HTMLElement) => {
    const path = tabElement.getAttribute("data-tab-path")
    if (!path) return

    drag.isReady = true
    drag.draggedPath = path
    drag.startX = e.clientX
    drag.startY = e.clientY
    drag.nearestPath = ""

    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseup", onMouseUp)
}

const activateDrag = () => {
    drag.isDragging = true
    drag.isReady = false
}

const updateNearestTarget = (clientX: number, clientY: number) => {
    const nearestBar = findClosestSortBar(clientX, clientY)
    drag.nearestPath = nearestBar?.getAttribute("data-sort-path") || ""
}

const resetDragState = () => {
    drag.isDragging = false
    drag.isReady = false
    drag.draggedPath = ""
    drag.nearestPath = ""
    drag.startX = 0
    drag.startY = 0

    document.removeEventListener("mousemove", onMouseMove)
    document.removeEventListener("mouseup", onMouseUp)
}

// ==================== 事件处理器 ====================
const onMouseDown = (e: MouseEvent) => {
    if (e.button !== 0) return

    const target = e.target as HTMLElement
    const tabElement = target.closest(".single-tab")
    if (!(tabElement instanceof HTMLElement)) return

    startDrag(e, tabElement)
}

const onMouseMove = (e: MouseEvent) => {
    if (drag.isReady && !drag.isDragging) {
        const distance = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY)
        if (distance >= DRAG_THRESHOLD) {
            activateDrag()
        } else {
            return
        }
    }

    if (drag.isDragging) {
        updateNearestTarget(e.clientX, e.clientY)
    }
}

const onMouseUp = () => {
    if (drag.isDragging) {
        reorderTabs()
    }
    resetDragState()
}

useHorizontalScroll(containerRef, { speed: 1.5 })

const tabClick = (tab: NavTab) => router.push(tab.path)

onMounted(() => {
    containerRef.value?.addEventListener("mousedown", onMouseDown)
})

onBeforeUnmount(() => {
    containerRef.value?.removeEventListener("mousedown", onMouseDown)
    document.removeEventListener("mousemove", onMouseMove)
    document.removeEventListener("mouseup", onMouseUp)
})
</script>

<template>
    <div ref="containerRef" v-auto-animate class="nav-tabs-container">
        <div class="sort-base-bar" data-sort-path="" :class="{ active: drag.nearestPath === '' && drag.isDragging }" />

        <template v-for="tab in navTabStore.cachedTabs" :key="tab.path">
            <singleTab
                class="single-tab"
                :data-tab-path="tab.path"
                :tab="tab"
                :closeable="!(tab.path === navTabStore.homeTabPath && navTabStore.cachedTabs.length === 1)"
                @tab-click="tabClick"
                @tab-close="navTabStore.tabsRemove"
                @contextmenu.prevent="openContextMenu($event, tab)"
            />

            <div class="sort-base-bar" :data-sort-path="tab.path" :class="{ active: drag.nearestPath === tab.path && drag.isDragging }" />
        </template>

        <el-dropdown ref="dropdownRef" :virtual-ref="virtualReference" virtual-triggering trigger="contextmenu" placement="bottom-start">
            <template #dropdown>
                <el-dropdown-menu v-if="contextMenu.tab">
                    <el-dropdown-item :disabled="contextMenu.tab.path !== route.path" @click="runContextAction(contextMenu.tab, 'refresh')">
                        <Icon name="mdi:refresh" class="mr-1" />
                        <span>刷新</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                        :disabled="navTabStore.cachedTabs.length === 1 && getContextTabIndex(contextMenu.tab) === 0"
                        @click="runContextAction(contextMenu.tab, 'close')"
                    >
                        <Icon name="mdi:close" class="mr-1" />
                        <span>关闭</span>
                    </el-dropdown-item>
                    <el-dropdown-item :disabled="navTabStore.cachedTabs.length <= 1" divided @click="runContextAction(contextMenu.tab, 'others')">
                        <Icon name="mdi:close-circle-outline" class="mr-1" />
                        <span>关闭其他</span>
                    </el-dropdown-item>
                    <el-dropdown-item :disabled="getContextTabIndex(contextMenu.tab) <= 0" @click="runContextAction(contextMenu.tab, 'left')">
                        <Icon name="mdi:arrow-left" class="mr-1" />
                        <span>关闭左侧</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                        :disabled="getContextTabIndex(contextMenu.tab) === -1 || getContextTabIndex(contextMenu.tab) >= navTabStore.cachedTabs.length - 1"
                        @click="runContextAction(contextMenu.tab, 'right')"
                    >
                        <Icon name="mdi:arrow-right" class="mr-1" />
                        <span>关闭右侧</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                        :disabled="navTabStore.cachedTabs.length === 1 && getContextTabIndex(contextMenu.tab) === 0"
                        divided
                        @click="runContextAction(contextMenu.tab, 'all')"
                    >
                        <Icon name="mdi:close-circle" class="mr-1" />
                        <span>关闭所有</span>
                    </el-dropdown-item>
                </el-dropdown-menu>
            </template>
        </el-dropdown>
    </div>
</template>

<style scoped>
.nav-tabs-container {
    display: flex;
    align-items: center;
    gap: 3px;
    height: 38px;
    padding: 0 12px;
    border-right: 1px solid #cbd5e1;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    user-select: none;
}

.nav-tabs-container::-webkit-scrollbar {
    height: 1px;
    margin-bottom: -1px;
}

.nav-tabs-container::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 2px;
}

.sort-base-bar {
    height: 20px;
    width: 3px;
    flex-shrink: 0;
    border-radius: 2px;
    background-color: transparent;
    transition: all 0.2s ease;
}

.sort-base-bar.active {
    background-color: #8d8d8d;
    height: 22px;
}
</style>
