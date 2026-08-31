<script setup lang="ts">
const route = useRoute()
const navTabStore = useNavTabStore()
const formData = reactive({
    name: ""
})

const isAdd = computed(() => route.name === "crudAdd" || route.name === "crudAdd2")
const pageTitle = computed(() => {
    if (route.name === "crudAdd2") return `新增 ${String(route.params.timestamp).slice(-6)}`
    if (route.name === "crudAdd") return "新增"

    return `编辑 ${String(route.params.id || "")}`.trim()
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
