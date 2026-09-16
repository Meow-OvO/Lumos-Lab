export interface BreadcrumbItem {
    title?: string
    path?: string
    clickable?: boolean
}

// type BreadcrumbInputItem = Omit<BreadcrumbItem, "title"> & { title?: string }

export const useBreadcrumbStore = defineStore("breadcrumbStore", () => {
    const router = useRouter()
    const itemsByPath = ref<Record<string, BreadcrumbItem[]>>({})

    const setBreadcrumbs = (path: string, items: BreadcrumbItem[]) => {
        itemsByPath.value[path] = items.map(item => ({
            ...item,
            title: item.title || String(router.resolve(item.path || "").meta.title || "")
        }))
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
