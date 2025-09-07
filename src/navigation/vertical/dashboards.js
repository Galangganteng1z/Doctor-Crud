import { Home, Circle, Package } from 'react-feather'

export default [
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
      }
    ]
  },
  {
    id: 'medicine',
    title: 'Medicine',
    icon: <Package size={20} />,
    children: [
      { id: 'medicineList', title: 'List', icon: <Circle size={12} />, navLink: '/dashboard/medicine' },
      { id: 'medicineCreate', title: 'Create', icon: <Circle size={12} />, navLink: '/dashboard/medicine/create' },
      { id: 'medicineTypes', title: 'Types', icon: <Circle size={12} />, navLink: '/dashboard/medicine/types' },
      { id: 'drugClassifications', title: 'Drug Classifications', icon: <Circle size={12} />, navLink: '/dashboard/medicine/classifications' },
      { id: 'dosageForms', title: 'Dosage Forms', icon: <Circle size={12} />, navLink: '/dashboard/medicine/dosage-forms' }
    ]
  }
]

// Append Medicine under Dashboards
export const medicineUnderDashboard = undefined
