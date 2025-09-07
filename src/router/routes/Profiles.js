import { lazy } from 'react'

const ProfileRoutes = [  
  {
    path: '/account-settings',
    component: lazy(() => import('@src/views/pages/account-setting'))
  }  
]

export default ProfileRoutes
