<script setup lang="ts">
const route = useRoute()
const navTabStore = useNavTabStore()
const formData = reactive({
    name: ""
})

const isAdd = computed(() => route.name === "crud-single-add" || route.name === "crud-multiple-add")
const pageTitle = computed(() => {
    if (route.name === "crud-multiple-add") return `新增 (多例 ${String(route.params.timestamp || "").slice(-6)})`
    if (route.name === "crud-single-add") return "新增 (单例)"
    if (route.name === "crud-view") return `查看 ${String(route.params.id || "")}`

    return `编辑 ${String(route.params.id || "")}`
})

watch(pageTitle, title => navTabStore.tabsUpdateCurrentTitle(title), { immediate: true })

defineOptions({
    name: "crudEdit"
})
</script>

<template>
    <div>{{ isAdd ? "新增" : "编辑" }}</div>

    <el-input v-model="formData.name" />
</template>
