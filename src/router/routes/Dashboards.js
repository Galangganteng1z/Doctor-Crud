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
  // Treatment (Biaya Perawatan)
  {
    path: '/dashboard/treatment/list',
    component: lazy(() => import('../../views/dashboard/treatments/ListTreatment')),
    exact: true
  },
  {
    path: '/dashboard/treatment/new',
    component: lazy(() => import('../../views/dashboard/treatments/FormTreatment')),
    exact: true
  },
  {
    path: '/dashboard/treatment/edit/:id',
    component: lazy(() => import('../../views/dashboard/treatments/FormTreatment')),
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
