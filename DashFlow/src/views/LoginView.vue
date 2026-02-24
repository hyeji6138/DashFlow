<template lang="">
    <div class="login">
        <h2>Login</h2>
        <div class="form-container">
            <div class="input-container">
                <input class="input-id" v-model="id" placeholder="ID"/>
                <input class="input-pw" v-model="pw" type="password" placeholder="Password"/>
            </div>
            <button @click="handleLogin">Login</button>
        </div>
        <p v-if="errorMessage" class="error">{{errorMessage}}</p>
    </div>
</template>
<script setup>
import { useAuthStore } from '@/stores/auth';
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
const id = ref('');
const pw = ref('');
const router = useRouter();
const auth = useAuthStore();
const errorMessage = ref('');

function handleLogin() {
    if(!id.value || !pw.value) {
        errorMessage.value = '*아이디와 비밀번호를 입력하세요.';
        return;
    }else{
        auth.login();
        router.replace('/dashboard');
    }
}

watch([id, pw], () => {
    errorMessage.value = '';
})
</script>
<style scoped lang="css">
    .login {
        height: 200px;
    }
    h2 {
        margin-bottom: 20px;
    }
    .form-container {
        display: flex;
        flex-flow: row;
        width: 400px;
        gap: 10px;
    }
    input {
        display: block;
        width: 300px;
        padding: 10px;
        box-sizing: border-box;
        margin-bottom: 10px;
    }
    input:last-child {
        margin: 0;
    }
    input:focus-visible {
        outline: none;
    }
    button {
        flex: 1;
        cursor: pointer;
    }
    .error {
        color: red;
        font-size: 15px;
        margin-top: 10px;
    }
</style>