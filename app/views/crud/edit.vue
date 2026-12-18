<script setup lang="ts">
import { ElMessage } from "element-plus"
import { useCrudStore } from "./store"

const route = useRoute()
const navTabStore = useNavTabStore()
const breadcrumbStore = useBreadcrumbStore()
const signalStore = useSignalStore()
const crudStore = useCrudStore()

defineOptions({ name: "crudEdit" })

type RecordType = "notice" | "article" | "question"

const typeOptions = [
    { label: "通知", value: "notice" },
    { label: "文章", value: "article" },
    { label: "问答", value: "question" }
] as const

const formRef = ref()

const formData = reactive<{ title: string; content: string; type: RecordType }>({ title: "", content: "", type: "notice" })

const isAdd = computed(() => route.name === "crudSingleAdd" || route.name === "crudMultipleAdd")
const isView = computed(() => route.name === "crudView")

const formRules = {
    title: [
        { required: true, message: "请输入标题", trigger: "blur" },
        { max: 50, message: "标题不能超过 50 个字符", trigger: "blur" }
    ],
    content: [{ required: true, message: "请输入内容", trigger: "blur" }]
}

// 标签页标题与面包屑统一在此设置
const setHeading = (title: string) => {
    navTabStore.tabsUpdateCurrentTitle(title)
    breadcrumbStore.setBreadcrumbs(route.path, [{ path: "/crud" }, { title }])
}

const init = () => {
    if (isAdd.value) {
        const suffix = route.name === "crudMultipleAdd" ? ` (多例 ${String(route.params.timestamp || "").slice(-6)})` : " (单例)"
        Object.assign(formData, { title: "", content: "", type: "notice" })
        setHeading(`新增${suffix}`)
    } else {
        const detail = crudStore.findById(Number(route.params.id))
        const modeText = isView.value ? "查看" : "编辑"

        if (detail) Object.assign(formData, { title: detail.title, content: detail.content, type: detail.type })
        setHeading(detail ? `${detail.title} - ${modeText}` : `${route.params.id} - ${modeText}`)
    }

    formRef.value?.clearValidate()
}

const submit = async () => {
    const valid = await formRef.value
        ?.validate()
        .then(() => true)
        .catch(() => false)
    if (!valid) return

    const payload = { title: formData.title.trim(), content: formData.content.trim(), type: formData.type }

    if (isAdd.value) crudStore.add(payload)
    else crudStore.update(Number(route.params.id), payload)

    ElMessage.success(isAdd.value ? "新增成功" : "修改成功")
    signalStore.emit("crud-list")
    await navTabStore.currentTabCloseAndNavigateTo("/crud")
}

const goBack = () => navTabStore.currentTabCloseAndNavigateTo("/crud")

// 新增/查看/编辑共用一个 keepAlive 实例，路由切换时必须重新初始化
watch(() => route.fullPath, init, { immediate: true })
</script>

<template>
    <el-card class="m-3">
        <el-form ref="formRef" :model="formData" :rules="formRules" :disabled="isView" label-width="60px">
            <el-form-item label="标题" prop="title">
                <el-input v-model="formData.title" maxlength="50" show-word-limit placeholder="请输入标题" />
            </el-form-item>
            <el-form-item label="类型" prop="type">
                <el-select v-model="formData.type" :style="{ width: '240px' }" placeholder="请选择类型">
                    <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item label="内容" prop="content">
                <el-input v-model="formData.content" type="textarea" :rows="8" placeholder="请输入内容" />
            </el-form-item>
        </el-form>

        <!-- 查看态下 el-form 的 disabled 会连带禁用表单内按钮，故操作行放在表单外 -->
        <div class="ml-[60px]">
            <el-button v-if="!isView" type="primary" @click="submit">保存</el-button>
            <el-button @click="goBack">{{ isView ? "返回" : "取消" }}</el-button>
        </div>
    </el-card>
</template>
