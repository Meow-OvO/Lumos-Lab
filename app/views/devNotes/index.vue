<template>
    <div class="p-3">
        <el-row :gutter="12">
            <el-col :span="6">
                <el-card>
                    <el-custom-card-title>开发文档地址</el-custom-card-title>

                    <el-input v-model="libs.keyword" class="mb-4" placeholder="输入关键字筛选" clearable></el-input>

                    <el-scrollbar height="calc(100vh - 252px)">
                        <template v-for="(item, index) in filteredLibsList">
                            <el-divider v-if="index" :style="{ margin: '10px 0' }"></el-divider>

                            <el-link underline="never" :href="item.documentUrl" target="_blank">
                                <div class="libs-item-grid">
                                    <Icon
                                        :name="item.icon"
                                        :style="{
                                            'grid-row': '1 / 3',
                                            'justify-self': 'center',
                                            'max-width': '24px',
                                            'max-height': '24px',
                                            width: '100%',
                                            height: '100%',
                                            color: item.color
                                        }"
                                    />

                                    <span class="pl-1 font-bold text-ellipsis text-nowrap overflow-hidden" :title="item.packageName">{{
                                        item.packageName
                                    }}</span>

                                    <span class="pl-1 text-ellipsis text-nowrap overflow-hidden text-[12px]" :title="item.documentUrl">{{
                                        item.documentUrl
                                    }}</span>
                                </div>
                            </el-link>
                        </template>
                    </el-scrollbar>
                </el-card>
            </el-col>

            <el-col :span="6">
                <el-card>
                    <el-custom-card-title>辅助工具地址</el-custom-card-title>

                    <el-input v-model="tools.keyword" class="mb-4" placeholder="输入关键字筛选" clearable></el-input>

                    <el-scrollbar height="calc(100vh - 252px)">
                        <template v-for="(item, index) in filteredToolsList">
                            <el-divider v-if="index" :style="{ margin: '10px 0' }"></el-divider>

                            <el-link underline="never" :href="item.toolUrl" target="_blank">
                                <div class="tools-item-grid">
                                    <Icon
                                        :name="item.icon"
                                        :style="{
                                            'grid-row': '1 / 3',
                                            'justify-self': 'center',
                                            'max-width': '24px',
                                            'max-height': '24px',
                                            width: '100%',
                                            height: '100%',
                                            color: item.color
                                        }"
                                    />

                                    <span class="pl-1 font-bold text-ellipsis text-nowrap overflow-hidden" :title="item.toolName">{{ item.toolName }}</span>

                                    <span class="pl-1 text-ellipsis text-nowrap overflow-hidden text-[12px]" :title="item.toolUrl">{{ item.toolUrl }}</span>
                                </div>
                            </el-link>
                        </template>
                    </el-scrollbar>
                </el-card>
            </el-col>
            <el-col :span="6">
                <gitCommitType />
            </el-col>
        </el-row>
    </div>
</template>

<script lang="ts" setup>
import gitCommitType from "./gitCommitType.vue"

import libsJson from "./libs.json"
import toolsJson from "./tools.json"

const libs = reactive({ keyword: "", list: libsJson })

const tools = reactive({ keyword: "", list: toolsJson })

const filteredLibsList = computed(() => {
    const keyword = libs.keyword.trim().toLowerCase()
    if (!keyword) return libs.list
    return libs.list.filter(item => {
        return Object.values(item).some(value => {
            if (typeof value === "string") return value.toLowerCase().includes(keyword)
            return String(value).toLowerCase().includes(keyword)
        })
    })
})

const filteredToolsList = computed(() => {
    const keyword = tools.keyword.trim().toLowerCase()
    if (!keyword) return tools.list
    return tools.list.filter(item => {
        return Object.values(item).some(value => {
            if (typeof value === "string") return value.toLowerCase().includes(keyword)
            return String(value).toLowerCase().includes(keyword)
        })
    })
})
</script>

<style scoped>
.libs-item-grid,
.tools-item-grid {
    display: grid;
    grid-template-columns: 36px 1fr;
    grid-template-rows: 1fr 1fr;
    align-items: center;
    /* gap: 10px; */
    /* height: 300px; */
}
</style>
