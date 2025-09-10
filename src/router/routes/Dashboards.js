import { lazy } from 'react'

const DashboardRoutes = [
  // Dashboards
  {
    path: '/dashboard',
    component: lazy(() => import('../../views/dashboard/clinico')),
    exact: true
  },
  {
    path: '/dashboard/analytics',
    component: lazy(() => import('../../views/dashboard/analytics'))
  },
  {
    path: '/dashboard/ecommerce',
    component: lazy(() => import('../../views/dashboard/ecommerce')),
    exact: true
  },
  {
    path: '/dashboard/medicine',
    exact: true,
    component: lazy(() => import('../../views/dashboard/medicine/list'))
  },
  {
    path: '/dashboard/medicine/create',
    exact: true,
    component: lazy(() => import('../../views/dashboard/medicine/create'))
  },
  {
    path: '/dashboard/medicine/edit/:uuid',
    exact: true,
    component: lazy(() => import('../../views/dashboard/medicine/edit')),
    meta: {
      navLink: '/dashboard/medicine/edit'
    }
  },
  {
    path: '/dashboard/medicine/types',
    exact: true,
    component: lazy(() => import('../../views/dashboard/medicine/types'))
  },
  {
    path: '/dashboard/medicine/classifications',
    exact: true,
    component: lazy(() => import('../../views/dashboard/medicine/classifications'))
  },
  {
    path: '/dashboard/medicine/dosage-forms',
    exact: true,
    component: lazy(() => import('../../views/dashboard/medicine/dosage-forms'))
  }
]

export default DashboardRoutes
