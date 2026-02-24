<template lang="">
    <div class="layout">
        <aside class="sidebar">
            <h2><a href="/">DashFlow</a></h2>
            <button @click="handleLogout">Logout</button>
            <ul class="menu">
                <li><a href="/dashboard">Dashboard</a></li>
                <li><a href="/users">Users</a></li>
            </ul>
        </aside>
        <main class="content">
            <router-view />
        </main>
    </div>
</template>
<script setup>
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
const router = useRouter();
const auth = useAuthStore();

function handleLogout() {
    auth.logout();
    router.replace('/');
}
</script>
<style scoped lang="css">
    .layout {
        display: flex;
        height: 100vh;
    }
    .sidebar {
        width: 220px;
        padding: 20px;
        background: #1e293b;
    }
    h2 {
        font-size: 30px;
        margin-bottom: 10px;
    }
    a {
        text-decoration: none;
        color: #fefefe;
    }
    ul {
        list-style: none;
    }
    .menu > li > a {
        display: block;
        padding: 10px;
    }
    .menu > li:hover {
        background: #354661;
    }
    button {
        margin-bottom: 20px;
        padding: 5px 10px;
        font-weight: bold;
        border-radius: 10px;
        cursor: pointer;
    }
    .content {
        flex: 1;
        padding: 24px;
        background: #f8fafc;
    }
</style>