import { lazy } from 'react'

const Facilities = [
  {
    path: '/facility/new',
    exact: true, // add exact so it doesn't catch child routes
    component: lazy(() => import('@src/views/pages/facility-onboard/index')),
    layout: 'BlankLayout'
  },
  {
    path: '/facility/success',
    exact: true, // add exact so it doesn't catch child routes
    component: lazy(() => import('@src/views/pages/facility-onboard/success')),
    layout: 'BlankLayout'
  }  
]

export default Facilities
