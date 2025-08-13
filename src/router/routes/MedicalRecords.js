import { lazy } from 'react'

const MedicalRecords = [
  {
    path: '/medical-records/add',
    component: lazy(() => import('@src/views/pages/medical-records/add'))
  },
  {
    path: '/medical-records',
    component: lazy(() => import('@src/views/pages/medical-records'))
  } 
]

export default MedicalRecords
