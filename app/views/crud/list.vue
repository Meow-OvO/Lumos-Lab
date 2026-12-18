<script setup lang="ts">
import dayjs from "dayjs"
import { ElMessage, ElMessageBox } from "element-plus"
import { Delete } from "@element-plus/icons-vue"
import { useCrudStore } from "./store"
import type { CrudItem } from "./store"

defineOptions({ name: "crud" })

const router = useRouter()

const crudStore = useCrudStore()
const signalStore = useSignalStore()

const typeOptions = [
    { label: "通知", value: "notice" },
    { label: "文章", value: "article" },
    { label: "问答", value: "question" }
]

const typeTextMap: Record<CrudItem["type"], string> = { notice: "通知", article: "文章", question: "问答" }

const loading = ref(false)

const queryForm = reactive({ keyword: "", type: "" })

const activeQuery = reactive({ keyword: "", type: "" })

const pagination = reactive({ currentPage: 1, pageSize: 20 })

const filteredData = computed(() => {
    const keyword = activeQuery.keyword.trim().toLowerCase()

    return crudStore.list.filter(item => {
        const matchedKeyword = !keyword || item.title.toLowerCase().includes(keyword) || item.content.toLowerCase().includes(keyword)
        const matchedType = !activeQuery.type || item.type === activeQuery.type

        return matchedKeyword && matchedType
    })
})

const pagedData = computed(() => {
    const start = (pagination.currentPage - 1) * pagination.pageSize
    return filteredData.value.slice(start, start + pagination.pageSize)
})

const handleSearch = async () => {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 300))

    activeQuery.keyword = queryForm.keyword
    activeQuery.type = queryForm.type
    pagination.currentPage = 1
    loading.value = false
}

const handleReset = () => {
    queryForm.keyword = ""
    queryForm.type = ""
    activeQuery.keyword = ""
    activeQuery.type = ""
    pagination.currentPage = 1
}

const handlePageSizeChange = (pageSize: number) => {
    pagination.pageSize = pageSize
    pagination.currentPage = 1
}

const getListItem = (row: unknown) => row as CrudItem
const getTypeText = (row: unknown) => typeTextMap[getListItem(row).type]
const getRowIndex = (index: number) => (pagination.currentPage - 1) * pagination.pageSize + index + 1

const handleDelete = (row: unknown) => {
    const target = getListItem(row)
    crudStore.remove(target.id)
    ElMessage.success("删除成功")

    const maxPage = Math.max(1, Math.ceil(filteredData.value.length / pagination.pageSize))
    if (pagination.currentPage > maxPage) pagination.currentPage = maxPage
}

const confirmDelete = async (row: unknown) => {
    try {
        await ElMessageBox.confirm("确认删除这条数据吗？", "删除确认", {
            icon: markRaw(Delete),
            type: "warning",
            confirmButtonText: "删除",
            confirmButtonClass: "el-button--danger",
            cancelButtonText: "取消"
        })
        handleDelete(row)
    } catch {
        return
    }
}

// 数据由共享 store 提供，收到刷新信号后只需修正越界页码
watch(signalStore.signal("crud-list"), () => {
    const maxPage = Math.max(1, Math.ceil(filteredData.value.length / pagination.pageSize))
    if (pagination.currentPage > maxPage) pagination.currentPage = maxPage
})

const goAdd = () => router.push("/crud/add")
const goAddMultiple = () => router.push(`/crud/add/${dayjs().format("MMDDHHmmss")}`)
const goView = (row: unknown) => {
    const target = getListItem(row)
    router.push(`/crud/view/${target.id}`)
}
const goEdit = (row: unknown) => {
    const target = getListItem(row)
    router.push(`/crud/edit/${target.id}`)
}
</script>

<template>
    <el-card class="m-3 box-border">
        <el-row class="content-container flex-col">
            <el-custom-card-title>CRUD列表</el-custom-card-title>

            <el-form :model="queryForm" inline>
                <el-form-item label="关键词">
                    <el-input v-model="queryForm.keyword" clearable placeholder="请输入标题或内容" @keyup.enter="handleSearch" />
                </el-form-item>

                <el-form-item label="类型">
                    <el-select v-model="queryForm.type" clearable placeholder="请选择类型" class="type-select">
                        <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
                    </el-select>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="handleSearch">
                        <el-icon><Search /></el-icon>
                        <span>查询</span>
                    </el-button>
                    <el-button @click="handleReset">
                        <el-icon><RefreshLeft /></el-icon>
                        <span>重置</span>
                    </el-button>
                    <el-button text type="primary" @click="goAdd">
                        <el-icon><Plus /></el-icon>
                        <span>新增 (单例新增页)</span>
                    </el-button>
                    <el-button text type="primary" @click="goAddMultiple">
                        <el-icon><CirclePlus /></el-icon>
                        <span>新增 (多例新增页)</span>
                    </el-button>
                </el-form-item>
            </el-form>

            <div class="relative overflow-hidden w-full" :style="{ flex: 1 }">
                <el-table v-loading="loading" :data="pagedData" border stripe class="absolute inset-0" height="100%" show-overflow-tooltip>
                    <el-custom-table-column type="index" label="序号" width="70" fixed="left" :index="getRowIndex" />
                    <el-custom-table-column prop="title" label="标题" min-width="200" fixed="left" />
                    <el-custom-table-column prop="content" label="内容" min-width="300" />
                    <el-custom-table-column label="类型" width="100">
                        <template #default="{ row }">
                            <el-tag>{{ getTypeText(row) }}</el-tag>
                        </template>
                    </el-custom-table-column>
                    <el-custom-table-column label="操作" width="210" fixed="right">
                        <template #default="{ row }">
                            <el-button type="primary" link class="mr-1" @click="goView(row)">
                                <icon name="ep:document" />
                                <span>查看</span>
                            </el-button>
                            <el-button type="primary" link class="mr-1" @click="goEdit(row)">
                                <icon name="ep:edit" />
                                <span>编辑</span>
                            </el-button>
                            <el-button type="danger" link @click="confirmDelete(row)">
                                <icon name="ep:delete" />
                                <span>删除</span>
                            </el-button>
                        </template>
                    </el-custom-table-column>
                </el-table>
            </div>

            <el-pagination
                v-model:current-page="pagination.currentPage"
                :page-size="pagination.pageSize"
                :total="filteredData.length"
                layout="total, sizes, prev, pager, next, jumper"
                background
                class="mt-4"
                @size-change="handlePageSizeChange"
            />
        </el-row>
    </el-card>
</template>

<style scoped>
.content-container {
    height: calc(100vh - 166px);
}

.type-select {
    width: 180px;
}
</style>
