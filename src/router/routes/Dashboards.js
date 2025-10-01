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

  {
    path: '/dashboard/doctor/new',
    component: lazy(() => import('../../views/dashboard/doctor/DoctorForm'))
  },
  
  {
    path: '/dashboard/doctor/list',
    component: lazy(() => import('../../views/dashboard/doctor/DoctorList'))
  },

  {
    path: '/dashboard/unid/new',
    component: lazy(() => import('../../views/dashboard/unid/UnidForm'))
  },
  
  {
    path: '/dashboard/unid/list',
    component: lazy(() => import('../../views/dashboard/unid/UnidList'))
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