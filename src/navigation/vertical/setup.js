import { BookOpen, Circle, Settings, Users } from 'react-feather'

export default [
  {
    header: 'Setup'
  },
  {
    id: 'organization',
    title: 'Organization',
    icon: <Settings size={20} />,
    children: [
      {
        id: 'member',
        title: 'Member',
        icon: <Users size={12} />,
        navLink: '/setup/facility/members'
      }
    ]
  }
]
