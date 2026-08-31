<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const formData = reactive({
    name: ""
})

defineOptions({
    name: "crudEdit"
})
</script>

<template>
    <div>{{ route.name === "crudAdd" ? "新增" : "编辑" }}</div>

    <el-input v-model="formData.name" />
</template>
