import { Home, Circle, Users, DollarSign } from 'react-feather'

export default [
  {
    header: 'Main'
  },
  {
    id: 'dashboards',
    title: 'Dashboards',
    icon: <Home size={20} />,
    badge: 'light-warning',
    badgeText: '2',
    children: [
      {
        id: 'analyticsDash',
        title: 'Analytics',
        icon: <Circle size={12} />,
        navLink: '/dashboard/analytics'
      },
      {
        id: 'eCommerceDash',
        title: 'eCommerce',
        icon: <Circle size={12} />,
        navLink: '/dashboard/ecommerce'
      },
      {
        id: 'treatment',
        title: 'Treatment',
        icon: <DollarSign size={20} />,
        children: [
          {
            id: 'treatmentList',
            title: 'List',
            icon: <Circle size={12} />,
            navLink: '/dashboard/treatment/list'
          },
          {
            id: 'treatmentNew',
            title: 'New',
            icon: <Circle size={12} />,
            navLink: '/dashboard/treatment/new'
          }
        ]
      },
      {
        id: 'patient',
        title: 'Patient',
        icon: <Users size={20} />,
        children: [
          {
            id: 'new-patient',
            title: 'New',
            icon: <Circle size={12} />,
            navLink: '/dashboard/patient/new'
          },
          {
            id: 'list-patient',
            title: 'List',
            icon: <Circle size={12} />,
            navLink: '/dashboard/patient/list'
          }
        ]
      }
    ]
  }
]
