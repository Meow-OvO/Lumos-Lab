interface Signal<T = unknown> {
    version: number
    payload?: T
}

export const useSignalStore = defineStore("signalStore", () => {
    const signals = ref<Record<string, Signal>>({})

    const emit = <T = unknown>(key: string, payload?: T) => {
        const prev = signals.value[key]
        signals.value[key] = { version: (prev?.version ?? 0) + 1, payload }
    }

    const signal = (key: string) => computed(() => signals.value[key])

    return { emit, signal }
})
