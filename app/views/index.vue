<script setup lang="ts"></script>

<template>
    <el-row class="home-container h-[100vh] bg-white" justify="center" align="middle">
        <img src="@/assets/imgs/logo.jpg" class="logo-img w-52" />

        <el-button type="primary" @click="$router.push('/devNotes')">
            to devNotes page
            <Icon name="material-symbols:arrow-forward-rounded" class="ml-2" />
        </el-button>
    </el-row>
</template>

<style scoped>
.home-container {
    flex-direction: column;
}
</style>
