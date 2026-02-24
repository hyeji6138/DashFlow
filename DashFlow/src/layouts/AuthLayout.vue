<template lang="">
    <div class="auth-layout">
        <h1><a href="/">DashFlow</a></h1>
        <router-view />
    </div>
</template>
<script setup>
</script>
<style scoped lang="css">
    .auth-layout {
        min-height: 100vh;
        display: flex;
        flex-flow: column;
        justify-content: center;
        align-items: center;
        background: #f5f5f5;
        gap: 30px;
    }
    h1 {
        font-size: 60px;
    }
    a {
        text-decoration: none;
        color: black;
    }
</style>