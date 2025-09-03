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
  // New Patient
  {
    path: '/dashboard/patient/new',
    component: lazy(() => import('../../views/dashboard/patients/FormPasienLengkap'))
  },
  // List Patient
  {
    path: '/dashboard/patient/list',
    component: lazy(() => import('../../views/dashboard/patients/ListPasienLengkap'))
  }
]

export default DashboardRoutes
