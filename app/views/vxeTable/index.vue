<script setup lang="jsx">
import { faker } from "@faker-js/faker"

defineOptions({ name: "vxeTable" })

const activeTab = ref("basic")

// ---------------- 基础表格 ----------------
const basicGrid = ref()
const basicLoading = ref(false)

const queryForm = reactive({ keyword: "", status: undefined })

const columns = [
    { type: "seq", title: "序号", width: 70 },
    { field: "name", title: "姓名", minWidth: 120, showOverflow: "tooltip" },
    { field: "department", title: "部门", minWidth: 140, showOverflow: "tooltip" },
    { field: "email", title: "邮箱", minWidth: 220, showOverflow: "tooltip" },
    {
        field: "salary",
        title: "月薪",
        width: 140,
        sortable: true,
        align: "right",
        formatter: ({ cellValue }) => `¥ ${Number(cellValue).toLocaleString()}`
    },
    {
        title: "状态",
        width: 100,
        slots: {
            default: ({ row }) => (
                <el-tag type={row.status === 1 ? "success" : "info"} effect="dark">
                    {row.status === 1 ? "在职" : "离职"}
                </el-tag>
            )
        }
    },
    {
        title: "操作",
        width: 180,
        slots: {
            default: ({ row }) => [
                <el-button type="primary" link onClick={() => ElMessage.info(`查看：${row.name}`)}>
                    <icon name="ep:document" class="mr-1" />
                    <span>查看</span>
                </el-button>,
                <el-button type="primary" link onClick={() => ElMessage.info(`编辑：${row.name}`)}>
                    <icon name="ep:edit" class="mr-1" />
                    <span>编辑</span>
                </el-button>
            ]
        }
    }
]

// 仅用于示例：本地生成 50 条数据，实际项目替换为接口数据
const basicList = ref(
    Array.from({ length: 50 }, () => ({
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        department: faker.commerce.department(),
        email: faker.internet.email(),
        salary: faker.number.int({ min: 8000, max: 50000 }),
        status: faker.helpers.arrayElement([1, 1, 0])
    }))
)

// 前端本地筛选（示例页面不接后端）
const displayList = computed(() => {
    const keyword = queryForm.keyword.trim().toLowerCase()

    return basicList.value.filter(item => {
        const matchedKeyword = !keyword || item.name.toLowerCase().includes(keyword) || item.department.toLowerCase().includes(keyword)
        const matchedStatus = queryForm.status === undefined || item.status === queryForm.status

        return matchedKeyword && matchedStatus
    })
})

const handleSearch = () => {
    basicLoading.value = true
    setTimeout(() => (basicLoading.value = false), 200)
}

const handleReset = () => {
    queryForm.keyword = ""
    queryForm.status = undefined
}

// ---------------- 树形表格 ----------------
const companyGrid = ref()

const levelMap = {
    1: { label: "公司", type: "primary" },
    2: { label: "部门", type: "success" },
    3: { label: "小组", type: "info" }
}

const companyColumns = [
    { field: "name", title: "组织名称", treeNode: true, minWidth: 260, align: "left", showOverflow: "tooltip" },
    { field: "manager", title: "负责人", width: 140 },
    { field: "headcount", title: "人数", width: 100, sortable: true }
    // {
    //     title: "层级",
    //     width: 120,
    //     slots: {
    //         default: ({ row }) => (
    //             <el-tag type={levelMap[row.type]?.type ?? "info"} effect="plain">
    //                 {levelMap[row.type]?.label ?? "-"}
    //             </el-tag>
    //         )
    //     }
    // },
    // {
    //     title: "操作",
    //     width: 160,
    //     slots: {
    //         default: ({ row }) =>
    //             row.hasChildren ? (
    //                 <el-button type="primary" link onClick={() => companyGrid.value?.toggleTreeExpand(row)}>
    //                     <icon name="mdi:unfold-more-horizontal" class="mr-1" />
    //                     <span>展开/收起</span>
    //                 </el-button>
    //             ) : null
    //     }
    // }
]

// 树形数据需带 hasChildren 标记（全局 treeConfig.hasChild 已配置为 "hasChildren"）
const companyData = ref([
    {
        id: "1",
        name: "见山科技有限公司",
        manager: "张伟",
        headcount: 128,
        type: 1,
        hasChildren: true,
        children: [
            {
                id: "1-1",
                name: "研发中心",
                manager: "李强",
                headcount: 56,
                type: 2,
                hasChildren: true,
                children: [
                    { id: "1-1-1", name: "前端组", manager: "王芳", headcount: 12, type: 3, hasChildren: false },
                    { id: "1-1-2", name: "后端组", manager: "赵磊", headcount: 18, type: 3, hasChildren: false },
                    { id: "1-1-3", name: "测试组", manager: "陈静", headcount: 9, type: 3, hasChildren: false }
                ]
            },
            { id: "1-2", name: "市场部", manager: "孙悦", headcount: 22, type: 2, hasChildren: false },
            { id: "1-3", name: "财务部", manager: "周敏", headcount: 8, type: 2, hasChildren: false }
        ]
    }
])

const expandAll = () => companyGrid.value?.setAllTreeExpand(true)
const collapseAll = () => companyGrid.value?.clearTreeExpand()
</script>

<template>
    <el-card class="m-3 box-border" :body-style="{ paddingTop: '8px' }">
        <el-tabs v-model="activeTab" class="vxe-tabs">
            <el-tab-pane label="基础表格" name="basic">
                <div class="tab-pane">
                    <el-form :model="queryForm" inline>
                        <el-form-item label="关键字">
                            <el-input v-model="queryForm.keyword" clearable placeholder="姓名 / 部门" @keyup.enter="handleSearch" />
                        </el-form-item>

                        <el-form-item label="状态">
                            <el-select v-model="queryForm.status" clearable placeholder="请选择状态" class="w-[120px]">
                                <el-option label="在职" :value="1" />
                                <el-option label="离职" :value="0" />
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
                        </el-form-item>
                    </el-form>

                    <div class="relative overflow-hidden w-full flex-1">
                        <vxe-grid ref="basicGrid" v-loading="basicLoading" :data="displayList" :columns="columns" height="auto" />
                    </div>
                </div>
            </el-tab-pane>

            <el-tab-pane label="树形表格" name="tree">
                <div class="tab-pane">
                    <el-form inline>
                        <el-form-item>
                            <el-button type="primary" @click="expandAll">
                                <el-icon><Plus /></el-icon>
                                <span>展开全部</span>
                            </el-button>
                            <el-button @click="collapseAll">
                                <el-icon><Minus /></el-icon>
                                <span>收起全部</span>
                            </el-button>
                        </el-form-item>
                    </el-form>

                    <div class="relative overflow-hidden w-full flex-1">
                        <vxe-grid
                            size="mini"
                            ref="companyGrid"
                            :data="companyData"
                            :columns="companyColumns"
                            :tree-config="{ rowField: 'id', childrenField: 'children', hasChild: 'hasChildren' }"
                            :row-config="{ keyField: 'id' }"
                            height="auto"
                        />
                    </div>
                </div>
            </el-tab-pane>
        </el-tabs>
    </el-card>
</template>

<style scoped>
.vxe-tabs {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 166px);
}

.vxe-tabs :deep(.el-tabs__content) {
    flex: 1;
    overflow: hidden;
}

.vxe-tabs :deep(.el-tab-pane) {
    height: 100%;
}

.tab-pane {
    display: flex;
    flex-direction: column;
    height: 100%;
}
</style>
