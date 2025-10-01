import { Home, Circle, Users, Package, DollarSign, UserCheck } from 'react-feather'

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
      },

      {
        id: 'doctor',
        title: 'Doctor',
        icon: <UserCheck size={20} />,
        children: [
          {
            id: 'new-doctor',
            title: 'New',
            icon: <Circle size={12} />,
            navLink: '/dashboard/doctor/new'
          },
          {
            id: 'list-doctor',
            title: 'List',
            icon: <Circle size={12} />,
            navLink: '/dashboard/doctor/list'
          }
        ]
      },
      {
        id: 'unid',
        title: 'Unid',
        icon: <Users size={20} />,
        children: [
          {
            id: 'new-unid',
            title: 'New',
            icon: <Circle size={12} />,
            navLink: '/dashboard/unid/new'
          },
          {
            id: 'list-unid',
            title: 'List',
            icon: <Circle size={12} />,
            navLink: '/dashboard/unid/list'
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
  }
]