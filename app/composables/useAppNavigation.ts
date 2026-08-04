import type { NavigationMenuItem } from '@nuxt/ui'

export function useAppNavigation() {
  const route = useRoute()

  const items = computed<NavigationMenuItem[]>(() => [
    {
      label: 'Dashboard',
      icon: 'i-lucide-layout-dashboard',
      to: '/',
      active: route.path === '/'
    },
    {
      label: 'Queue',
      icon: 'i-lucide-list-ordered',
      to: '/queue',
      active: route.path.startsWith('/queue')
    },
    {
      label: 'Projects',
      icon: 'i-lucide-folder',
      to: '/projects',
      active: route.path.startsWith('/projects')
    },
    {
      label: 'Printers',
      icon: 'i-lucide-printer',
      to: '/printers',
      active: route.path.startsWith('/printers')
    },
    {
      label: 'Filaments',
      icon: 'i-lucide-cylinder',
      to: '/filaments',
      active: route.path.startsWith('/filaments')
    }
  ])

  return { items }
}
