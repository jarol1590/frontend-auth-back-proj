import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../store/views/Login.vue';
import Register from '../store/views/Register.vue';
import VerifyEmail from '../store/views/VerifyEmail.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Login',
      component: LoginPage,
    },
    {
      path: '/register',
      name: 'Register',
      component: Register,
    },
    {
      path: '/verify-email',
      name: 'VerifyEmail',
      component: VerifyEmail,
    },
  ],
})

export default router
