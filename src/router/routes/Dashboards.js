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
    component: lazy(() => import('../../views/apps/medicine/list'))
  },
  {
    path: '/dashboard/medicine/create',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/create'))
  },
  {
    path: '/dashboard/medicine/edit/:uuid',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/edit')),
    meta: {
      navLink: '/dashboard/medicine/edit'
    }
  },
  {
    path: '/dashboard/medicine/types',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/types'))
  },
  {
    path: '/dashboard/medicine/types/create',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/types/create'))
  },
  {
    path: '/dashboard/medicine/types/edit/:uuid',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/types/edit')),
    meta: {
      navLink: '/dashboard/medicine/types/edit'
    }
  },
  {
    path: '/dashboard/medicine/classifications',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/classifications'))
  },
  {
    path: '/dashboard/medicine/classifications/create',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/classifications/create'))
  },
  {
    path: '/dashboard/medicine/classifications/edit/:uuid',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/classifications/edit')),
    meta: {
      navLink: '/dashboard/medicine/classifications/edit'
    }
  },
  {
    path: '/dashboard/medicine/dosage-forms',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/dosage-forms'))
  },
  {
    path: '/dashboard/medicine/dosage-forms/create',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/dosage-forms/create'))
  },
  {
    path: '/dashboard/medicine/dosage-forms/edit/:uuid',
    exact: true,
    component: lazy(() => import('../../views/apps/medicine/dosage-forms/edit')),
    meta: {
      navLink: '/dashboard/medicine/dosage-forms/edit'
    }
  }
]

export default DashboardRoutes
