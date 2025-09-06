import { lazy } from 'react'

const Setups = [
  {
    path: '/setup/facility/members',
    component: lazy(() => import('@src/views/pages/members'))
  }  
]

export default Setups
