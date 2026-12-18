type FitHeightTarget = string | Ref<HTMLElement | null> | HTMLElement | null
type FitHeightObserveTarget = "window" | "target" | "parent"

export interface UseFitHeightOptions {
    target?: FitHeightTarget
    topSpace?: number
    bottomSpace?: number
    defaultHeight?: number | string
    observe?: boolean | FitHeightObserveTarget[]
}

interface UseFitHeightReturn {
    height: Ref<string>
    calcHeight: () => void
}

const formatHeight = (height: number | string): string => (typeof height === "number" ? `${height}px` : height)

export const useFitHeight = (options: UseFitHeightOptions): UseFitHeightReturn => {
    const { target, topSpace, bottomSpace, defaultHeight = 500, observe = true } = options

    const fallbackHeight = formatHeight(defaultHeight)
    const height = ref(fallbackHeight)
    let resizeObserver: ResizeObserver | null = null
    let frameId: number | null = null

    const shouldObserve = (observeTarget: FitHeightObserveTarget) => observe === true || (Array.isArray(observe) && observe.includes(observeTarget))

    const getTargetElement = (): HTMLElement | null => {
        if (!target || typeof document === "undefined") return null
        if (typeof target === "string") return document.querySelector<HTMLElement>(target)
        if (target instanceof HTMLElement) return target
        return target.value
    }

    const calcHeight = () => {
        if (typeof window === "undefined") return

        if (topSpace !== undefined && bottomSpace !== undefined) {
            height.value = `calc(100vh - ${topSpace}px - ${bottomSpace}px)`
            return
        }

        const targetEl = getTargetElement()
        if (!targetEl) {
            height.value = fallbackHeight
            return
        }

        // KeepAlive 失活时 DOM 被移出文档，此时量到的是 0，直接跳过避免写入错误高度
        if (!targetEl.isConnected) return

        if (bottomSpace !== undefined) {
            const { top } = targetEl.getBoundingClientRect()
            height.value = `calc(100vh - ${top}px - ${bottomSpace}px)`
            return
        }

        if (topSpace !== undefined) {
            const { bottom } = targetEl.getBoundingClientRect()
            const dynamicBottomSpace = Math.max(window.innerHeight - bottom, 0)
            height.value = `calc(100vh - ${topSpace}px - ${dynamicBottomSpace}px)`
            return
        }

        height.value = fallbackHeight
    }

    const scheduleCalcHeight = () => {
        if (typeof window === "undefined") return

        if (frameId !== null) cancelAnimationFrame(frameId)
        frameId = requestAnimationFrame(() => {
            frameId = null
            calcHeight()
        })
    }

    const bindResizeObserver = () => {
        if (typeof ResizeObserver === "undefined") return

        const targetEl = getTargetElement()
        if (!targetEl) return

        resizeObserver = new ResizeObserver(scheduleCalcHeight)
        if (shouldObserve("target")) {
            resizeObserver.observe(targetEl)
        }

        if (shouldObserve("parent") && targetEl.parentElement) {
            resizeObserver.observe(targetEl.parentElement)
        }
    }

    onMounted(() => {
        nextTick(() => {
            calcHeight()
            bindResizeObserver()
        })

        if (shouldObserve("window")) {
            window.addEventListener("resize", scheduleCalcHeight)
        }
    })

    // KeepAlive 组件被重新激活时不会重新挂载，需在激活后重算一次
    onActivated(() => {
        nextTick(scheduleCalcHeight)
    })

    onBeforeUnmount(() => {
        resizeObserver?.disconnect()
        window.removeEventListener("resize", scheduleCalcHeight)

        if (frameId !== null) {
            cancelAnimationFrame(frameId)
            frameId = null
        }
    })

    return { height, calcHeight }
}
