<script setup lang="ts">
const route = useRoute()
const router = useRouter()

const siblingRoutes = [
    { path: "/nestedRoute/level-one/level-two", title: "第三级路由 1" },
    { path: "/nestedRoute/level-one/level-three", title: "第三级路由 2" },
    { path: "/nestedRoute/level-one/level-four", title: "第三级路由 3" },
    { path: "/nestedRoute/level-one/level-five", title: "第三级路由 4" }
]
</script>

<template>
    <div class="mt-4 border-l-2 border-green-500 pl-4">
        <div>当前是{{ route.meta.menu?.label }}</div>
        <el-space wrap class="mt-3">
            <el-button
                v-for="siblingRoute in siblingRoutes"
                :key="siblingRoute.path"
                :type="siblingRoute.path === route.path ? 'primary' : 'default'"
                @click="router.push(siblingRoute.path)"
            >
                {{ siblingRoute.title }}
            </el-button>
        </el-space>
    </div>
</template>
