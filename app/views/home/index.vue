<script setup lang="ts">
const env = process.env.NODE_ENV
const config = useRuntimeConfig()
</script>

<template>
    <div class="p-3">
        <el-row :gutter="12">
            <el-col :span="6">
                <el-card>
                    <el-custom-card-title>这是什么 ✨❤️🎉</el-custom-card-title>

                    <p class="text-[14px] mb-4">
                        🚀
                        通用型的前端启动模板（pc），尽可能不做，少做限制，通过更通用的，流行的，健壮的技术选型与开发约定，使其能够尽可能长久的为更多的业务场景提供启动支持
                    </p>
                </el-card>
            </el-col>

            <el-col :span="6">
                <el-card class="mb-3">
                    <el-custom-card-title>关于应用</el-custom-card-title>

                    <div class="text-[14px]">
                        <p class="mb-2">
                            🕗
                            <strong>构建时间: </strong>
                            {{ config.public.buildTime }}
                        </p>

                        <p class="mb-2">
                            🌳
                            <strong>当前环境: </strong>
                            {{ env }}
                        </p>
                    </div>
                </el-card>
            </el-col>

            <el-col :span="6">
                <el-card class="mb-3">
                    <el-custom-card-title>联系方式</el-custom-card-title>

                    <div class="text-[14px]">
                        <p class="mb-2">
                            本应用的任何问题 , 或者希望在本应用中看到任何内容 , 可以提 issue 给我 , 也许不一定能及时实现 , 但每一条我都会认真查阅 .
                        </p>

                        <p class="mb-1">
                            <strong>代码仓库: </strong>

                            <a href="https://github.com/Meow-OvO/Lumos-Lab" class="underline" target="blank">https://github.com/Meow-OvO/Lumos-Lab</a>
                        </p>
                    </div>
                </el-card>
            </el-col>

            <el-col :span="6">
                <el-card class="mb-3">
                    <el-custom-card-title>记录想要做的内容</el-custom-card-title>
                    <el-tag type="primary" effect="dark">请求封装($fetch)</el-tag>
                    <el-tag type="primary" effect="dark">AI应用</el-tag>
                    <el-tag type="primary" effect="dark">GIS</el-tag>
                    <el-tag type="primary" effect="dark">Teleport</el-tag>
                    <el-tag type="primary" effect="dark">国内外地图调用</el-tag>
                    <el-tag type="primary" effect="dark">国内访问地址</el-tag>
                </el-card>

                <el-card class="mb-3">
                    <el-custom-card-title>记录做过的内容</el-custom-card-title>
                    <el-tag type="primary" effect="dark">手动路由行为</el-tag>
                    <el-tag type="primary" effect="dark">导航layout</el-tag>
                    <el-tag type="primary" effect="dark">github page部署</el-tag>
                    <el-tag type="primary" effect="dark">百万级数据 Echarts</el-tag>
                    <el-tag type="primary" effect="dark">构建时间打标</el-tag>
                    <el-tag type="primary" effect="dark">NavTab标签导航</el-tag>
                    <el-tag type="primary" effect="dark">SPA的页面手动刷新</el-tag>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>

<style scoped>
.el-tag {
    margin-bottom: 12px;
    margin-right: 12px;
}
</style>
