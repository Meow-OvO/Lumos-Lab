<script setup lang="ts">
const route = useRoute()
const navTabStore = useNavTabStore()
const breadcrumbStore = useBreadcrumbStore()

defineOptions({ name: "crudEdit" })

type RecordType = "notice" | "article" | "question"

const typeOptions = [
    { label: "通知", value: "notice" },
    { label: "文章", value: "article" },
    { label: "问答", value: "question" }
] as const

const formData = reactive<{ title: string; content: string; type: RecordType }>({ title: "", content: "", type: "notice" })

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
    <el-card class="m-3">
        <el-form :model="formData" label-width="60px">
            <el-form-item label="标题">
                <el-input v-model="formData.title" placeholder="请输入标题" />
            </el-form-item>
            <el-form-item label="类型">
                <el-select v-model="formData.type" :style="{ width: '240px' }" placeholder="请选择类型">
                    <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item label="内容">
                <el-input v-model="formData.content" type="textarea" :rows="8" placeholder="请输入内容" />
            </el-form-item>
        </el-form>
    </el-card>
</template>
