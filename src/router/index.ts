import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Main',
    component: () => import('../views/Main.vue')
  },
  {
    path: '/iOS',
    redirect: '/'
  },
  {
    path: '/Zenzai',
    name: 'Zenzai',
    component: () => import('../views/Zenzai.vue')
  },
  {
    path: '/Contact',
    name: 'Contact',
    component: () => import('../views/Contact.vue')
  },
  {
    path: '/PrivacyPolicy',
    name: 'PrivacyPolicy',
    component: () => import('../views/PrivacyPolicy.vue')
  },
  {
    path: '/TermsOfService',
    name: 'TermsOfService',
    component: () => import('../views/TermsOfService.vue')
  },
  {
    path: '/CustomTabs',
    name: 'CustomTabs',
    component: () => import('../views/CustomTabs.vue')
  },
  {
    path: '/macOS',
    name: 'Desktop',
    component: () => import('../views/Desktop.vue')
  },
  {
    path: '/OpenSource',
    name: 'OpenSource',
    component: () => import('../views/OpenSource.vue')
  },
  {
    path: '/QA',
    name: 'QA',
    component: () => import('../views/QA.vue')
  }
]

export const scrollBehavior: RouterScrollBehavior = (to, _from, savedPosition) => {
  if (savedPosition) return savedPosition

  const target = to.hash && document.getElementById(to.hash.slice(1))
  if (target) {
    target.scrollIntoView({ block: 'start' })
    return false
  }

  return { top: 0 }
}
