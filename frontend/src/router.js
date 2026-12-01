import { createRouter, createWebHistory } from 'vue-router'
import ReleaseList from './pages/ReleaseList.vue'
import ReleaseCreate from './pages/ReleaseCreate.vue'
import Login from './pages/Login.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: ReleaseList },
    { path: '/new', component: ReleaseCreate },
    { path: '/login', component: Login },
  ],
})
