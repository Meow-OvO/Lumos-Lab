export interface BreadcrumbItem {
    title: string
    path?: string
    clickable?: boolean
}

export const useBreadcrumbStore = defineStore("breadcrumbStore", () => {
    const itemsByPath = ref<Record<string, BreadcrumbItem[]>>({})

    const setBreadcrumbs = (path: string, items: BreadcrumbItem[]) => {
        itemsByPath.value[path] = items.map(item => ({ ...item }))
    }

    const clearBreadcrumbs = (path: string) => {
        delete itemsByPath.value[path]
    }

    return {
        itemsByPath,
        setBreadcrumbs,
        clearBreadcrumbs
    }
})
