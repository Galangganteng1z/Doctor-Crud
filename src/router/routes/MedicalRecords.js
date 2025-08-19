import { lazy } from 'react'

const MedicalRecords = [
  {
    path: '/medical-records/:mrNumber/medical-record-unit/:mrUnitNumber',
    component: lazy(() => import('@src/views/pages/medical-records/medical-record-units/edit'))
  },
  {
    path: '/medical-records/add',
    component: lazy(() => import('@src/views/pages/medical-records/add'))
  },
  {
    path: '/medical-records',
    exact: true, // add exact so it doesn't catch child routes
    component: lazy(() => import('@src/views/pages/medical-records'))
  } 
]

export default MedicalRecords
