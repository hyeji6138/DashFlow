<template lang="">
    <div class="dashboard">
        <h2>대시보드</h2>
        <input placeholder="이름 검색" v-model="keyword" class="search-name"/>
        <table class="user-table">
            <thead>
                <tr>
                    <th class="user-id">ID</th>
                    <th class="user-name">이름</th>
                    <th class="user-email">Email</th>
                    <th class="user-status">상태</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="user in filterdUsers" :key="user.id" class="user-tr">
                    <td>{{user.id}}</td>
                    <td>{{user.name}}</td>
                    <td>{{user.email}}</td>
                    <td><p v-if="user.active" class="status-active"></p></td>
                </tr>
            </tbody>
        </table>

        <section class="status">
            <div class="card" v-for="stat in status" :key="stat.title">
                <h3>{{stat.title}}</h3>
                <p>{{stat.value}}</p>
            </div>
        </section>
    </div>
</template>
<script setup>
import {ref, computed} from 'vue';
const keyword = ref('');
const users = ref([
    {id: 1, name: '홍길동', email: 'hong@test.com', active: true},
    {id: 2, name: '김철수', email: 'kim@test.com', active: true},
    {id: 3, name: '이영희', email: 'lee@test.com', active: false},
])

const filterdUsers = computed(() => {
    return users.value.filter(user => user.name.includes(keyword.value));
})
const totalUsers = computed(() => {
    return users.value.length;
})
const activeUsers = computed(() => {
    return users.value.filter(user => user.active).length;
})
const status = computed(() => {
    return [
        {title: '전체 사용자 수', value: totalUsers},
        {title: '활성 사용자 수', value: activeUsers},
    ]
})
</script>
<style scoped lang="css">
    .search-name {
        float: right;
        padding: 8px 10px;
        border: 1px solid #333;
        margin-bottom: 20px;
    }
    .search-name:focus-visible {
        outline: none;
    }
    .user-table {
        width: 100%;
        border-collapse: collapse;
    }
    .user-tr {
        text-align: center;
        cursor: pointer;
    }
    .user-tr:hover {
        background: #f5f7fa;
    }
    th, td {
        padding: 10px;
    }
    th.user-id {
        width: 10%;
    }
    th.user-name {
        width: 20%;
    }
    th.user-email {
        width: 60%;
    }
    th.user-status {
        width: 10%;
    }
    .status-active {
        width: 10px;
        height: 10px;
        background: lightgreen;
        border-radius: 5px;
        margin: 0 auto;
    }
    .status {
        display: flex;
        flex-flow: row;
        margin-top: 30px;
        align-items: center;
        gap: 20px;
    }
    .status>.card {
        /* width: 200px; */
        flex: 1;
        padding: 20px;
        border-radius: 20px;
        background: #f5f7fa;
    }
    .status>.card>h3 {
        text-align: center;
        margin-bottom: 20px;
    }
    .status>.card>p {
        text-align: center;
        font-size: 24px;
        font-weight: bold;
    }
</style>