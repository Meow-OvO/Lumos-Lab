<script setup lang="ts">
interface ListItem {
    id: number
    title: string
    content: string
    type: "notice" | "article" | "question"
}

defineOptions({ name: "crud" })

const router = useRouter()

const typeOptions = [
    { label: "通知", value: "notice" },
    { label: "文章", value: "article" },
    { label: "问答", value: "question" }
]

const typeTextMap: Record<ListItem["type"], string> = {
    notice: "通知",
    article: "文章",
    question: "问答"
}

const tableData = ref<ListItem[]>([
    { id: 1, title: "系统升级通知", content: "平台将在周五晚间进行例行维护。", type: "notice" },
    { id: 2, title: "表格缓存实践", content: "整理后台标签页和 KeepAlive 的使用经验。", type: "article" },
    { id: 3, title: "如何重置筛选", content: "点击重置按钮后恢复默认查询条件。", type: "question" },
    { id: 4, title: "数据导入说明", content: "支持按模板批量导入业务数据。", type: "notice" },
    { id: 5, title: "本地分页示例", content: "前端根据查询结果进行分页切片。", type: "article" },
    { id: 6, title: "删除后分页处理", content: "删除最后一页数据后自动回退页码。", type: "question" },
    { id: 7, title: "权限配置提醒", content: "菜单权限更新后需要重新登录生效。", type: "notice" },
    { id: 8, title: "表单校验规则", content: "新增和编辑页面共用基础校验逻辑。", type: "article" },
    { id: 9, title: "查询条件保留", content: "返回列表时可结合缓存保留筛选状态。", type: "question" },
    { id: 10, title: "操作日志查看", content: "支持在详情页查看数据变更记录。", type: "notice" },
    { id: 11, title: "组件命名约定", content: "需要缓存的页面应保持唯一组件名。", type: "article" },
    { id: 12, title: "分页大小选择", content: "用户可以按需要切换每页展示数量。", type: "question" }
])

const queryForm = reactive({
    keyword: "",
    type: ""
})

const activeQuery = reactive({
    keyword: "",
    type: ""
})

const pagination = reactive({
    currentPage: 1,
    pageSize: 5
})

const filteredData = computed(() => {
    const keyword = activeQuery.keyword.trim().toLowerCase()

    return tableData.value.filter(item => {
        const matchedKeyword = !keyword || item.title.toLowerCase().includes(keyword) || item.content.toLowerCase().includes(keyword)
        const matchedType = !activeQuery.type || item.type === activeQuery.type

        return matchedKeyword && matchedType
    })
})

const pagedData = computed(() => {
    const start = (pagination.currentPage - 1) * pagination.pageSize
    return filteredData.value.slice(start, start + pagination.pageSize)
})

const handleSearch = () => {
    activeQuery.keyword = queryForm.keyword
    activeQuery.type = queryForm.type
    pagination.currentPage = 1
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

const getListItem = (row: unknown) => row as ListItem
const getTypeText = (row: unknown) => typeTextMap[getListItem(row).type]
const getRowIndex = (index: number) => (pagination.currentPage - 1) * pagination.pageSize + index + 1

const handleDelete = (row: unknown) => {
    const target = getListItem(row)
    tableData.value = tableData.value.filter(item => item.id !== target.id)

    const maxPage = Math.max(1, Math.ceil(filteredData.value.length / pagination.pageSize))
    if (pagination.currentPage > maxPage) pagination.currentPage = maxPage
}

const goAdd = () => router.push("/crud/add")
const goAddMultiple = () => router.push(`/crud/add/${Date.now()}`)
const goView = (row: unknown) => {
    const target = getListItem(row)
    router.push(`/crud/edit?id=${target.id}&mode=view`)
}
const goEdit = (row: unknown) => {
    const target = getListItem(row)
    router.push(`/crud/edit?id=${target.id}`)
}
</script>

<template>
    <el-card class="m-3 box-border">
        <el-row class="content-container flex-col">
            <el-custom-card-title>CRUD列表</el-custom-card-title>

            <el-form :model="queryForm" inline class="query-form">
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
                        <el-icon><Plus /></el-icon>
                        <span>新增 (多例新增页)</span>
                    </el-button>
                </el-form-item>
            </el-form>

            <div class="relative overflow-hidden w-full" :style="{ flex: 1 }">
                <el-table :data="pagedData" border stripe class="absolute inset-0" height="100%" show-overflow-tooltip>
                    <el-custom-table-column type="index" label="序号" width="70" fixed="left" :index="getRowIndex" />
                    <el-custom-table-column prop="title" label="标题" min-width="180" fixed="left" />
                    <el-custom-table-column prop="content" label="内容" min-width="260" />
                    <el-custom-table-column label="类型" width="100">
                        <template #default="{ row }">
                            <el-tag>{{ getTypeText(row) }}</el-tag>
                        </template>
                    </el-custom-table-column>
                    <el-custom-table-column label="操作" width="190" fixed="right">
                        <template #default="{ row }">
                            <el-link type="primary" class="operation-link" @click="goView(row)">
                                <el-icon><View /></el-icon>
                                &nbsp;
                                <span>查看</span>
                            </el-link>
                            <el-link type="primary" class="operation-link" @click="goEdit(row)">
                                <el-icon><Edit /></el-icon>
                                &nbsp;
                                <span>编辑</span>
                            </el-link>
                            <el-popconfirm title="确认删除这条数据吗？" @confirm="handleDelete(row)">
                                <template #reference>
                                    <el-link type="danger" class="operation-link">
                                        <el-icon><Delete /></el-icon>
                                        &nbsp;
                                        <span>删除</span>
                                    </el-link>
                                </template>
                            </el-popconfirm>
                        </template>
                    </el-custom-table-column>
                </el-table>
            </div>

            <el-pagination
                v-model:current-page="pagination.currentPage"
                :page-size="pagination.pageSize"
                :page-sizes="[5, 10, 20]"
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

.query-form {
    /* width: 100%; */
    /* padding: 16px 16px 0; */
    /* margin-bottom: 16px; */
    /* background: #fff; */
    /* border: 1px solid var(--el-border-color-light); */
    /* border-radius: 4px; */
}

.type-select {
    width: 180px;
}

.operation-link {
    margin-right: 10px;
    gap: 2px;
}

.operation-link:last-child {
    margin-right: 0;
}
</style>
