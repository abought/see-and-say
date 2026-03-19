import { createRouter, createWebHashHistory, type RouteLocationNormalized } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CategoryView from '@/views/CategoryView.vue'
import SettingsView from '@/views/SettingsView.vue'
import { categories } from '@/data/categories'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string | ((route: RouteLocationNormalized) => string)
  }
}

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Home' },
    },
    {
      path: '/category/:id',
      name: 'category',
      component: CategoryView,
      meta: {
        title: (route) => categories.find((c) => c.id === route.params.id)?.label ?? 'Category',
      },
    },
    {
      path: '/settings',
      name: 'settings',
      component: SettingsView,
      meta: { title: 'Settings' },
    },
  ],
})

const SUFFIX = 'See and Say'

router.afterEach((to) => {
  const raw = to.meta.title
  const pageName = typeof raw === 'function' ? raw(to) : raw
  document.title = pageName ? `${pageName} | ${SUFFIX}` : SUFFIX
})

export default router
