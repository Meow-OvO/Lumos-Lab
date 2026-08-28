<template>
    <div class="mt-4 border-l-2 border-blue-500 pl-4">
        <p>当前是第二级路由：level-one</p>
        <NuxtLink to="/nestedRoute/level-one/level-two">进入第三级</NuxtLink>
        <NuxtPage />
    </div>
</template>
