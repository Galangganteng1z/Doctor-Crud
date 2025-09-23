import { exact } from 'prop-types'
import { lazy } from 'react'

const Setups = [
  {
    path: '/setup/facility',
    exact: true,
    component: lazy(() => import('@src/views/pages/facility'))
  },
  {
    path: '/setup/facility/members',
    exact: true,
    component: lazy(() => import('@src/views/pages/members'))
  }  
]

export default Setups
