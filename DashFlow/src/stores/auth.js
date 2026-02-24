import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore('auth', () => {
    const isLoggedIn = ref(localStorage.getItem('login') == 'true');

    function login() {
        isLoggedIn.value = true;
        localStorage.setItem('login', 'true');
    }

    function logout() {
        isLoggedIn.value = false;
        localStorage.setItem('login', 'false');
    }

    return  {isLoggedIn, login, logout }
})