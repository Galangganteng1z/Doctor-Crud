import { Home, Circle, Users, Package, DollarSign, BookOpen } from 'react-feather'

export default [
  {
    header: 'Medical Record'
  },
  {
    id: 'medicalRecord',
    title: 'Medical Record',
    icon: <BookOpen size={20} />,
    navLink: '/medical-records'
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
