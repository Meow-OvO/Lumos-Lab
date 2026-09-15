<script setup lang="ts">
const route = useRoute()
const navTabStore = useNavTabStore()
const breadcrumbStore = useBreadcrumbStore()

defineOptions({ name: "crudEdit" })

const formData = reactive({ name: "" })

const isAdd = computed(() => route.name === "crudSingleAdd" || route.name === "crudMultipleAdd")

const pageTitle = computed(() => {
    if (route.name === "crudMultipleAdd") return `新增 (多例 ${String(route.params.timestamp || "").slice(-6)})`
    if (route.name === "crudSingleAdd") return "新增 (单例)"
    if (route.name === "crudView") return `查看 ${String(route.params.id || "")}`

    return `编辑 ${String(route.params.id || "")}`
})

watch(pageTitle, title => navTabStore.tabsUpdateCurrentTitle(title), { immediate: true })

onMounted(() => {
    breadcrumbStore.setBreadcrumbs(route.path, [{ title: "CRUD" }, { title: pageTitle.value, path: route.path, clickable: false }])
})
</script>

<template>
    <div>{{ isAdd ? "新增" : "编辑" }}</div>

    <el-input v-model="formData.name" />
</template>
