import { createRouter, createWebHistory } from 'vue-router';
import AuthLayout from '@/layouts/AuthLayout.vue';
import DefaultLayout from '@/layouts/DefaultLayout.vue';
import LoginView from '@/views/LoginView.vue';
import DashboardView from '@/views/DashboardView.vue';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/',
      component: AuthLayout,
      children: [
        {
          path: 'login',
          component: LoginView
        }
      ]
    },
    {
      path: '/',
      component: DefaultLayout,
      meta: {requiresAuth: true},
      children: [
        {
          path: 'dashboard',
          component: DashboardView
        }
      ]
    }
  ],
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  if(to.meta.requiresAuth && !auth.isLoggedIn) {
    return '/login';
  }
  if(to.path === '/login' && auth.isLoggedIn){
    return '/dashboard';
  }
});

export default router
