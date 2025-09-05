// ** React Imports
import { useEffect, useState } from 'react'
import { UncontrolledDropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'reactstrap'
import { User, LogOut } from 'react-feather'

// ** Custom Components
import Avatar from '@components/avatar'
import { Link } from 'react-router-dom'

// ** Third Party Components
import classnames from 'classnames'

// ** Utils
import { isUserLoggedIn } from '@utils'

// Default Avatar Image
import defaultAvatar from '@src/assets/images/portrait/small/avatar-s-11.jpg'

// ** Store & Actions
import { useDispatch } from 'react-redux'
import { handleLogout } from '@store/actions/auth'
import { useAuth } from '@src/utility/context/AuthContext'

const Profile = () => {
  // ** Store Vars
  const dispatch = useDispatch()
  const { user } = useAuth()

  // ** State
  const [userData, setUserData] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const [currentFacility, setCurrentFacility] = useState(null)

  //** ComponentDidMount
  useEffect(() => {
    if (isUserLoggedIn() !== null) {
      setCurrentFacility(JSON.parse(localStorage.getItem('currentFacility')))
    }
  }, [])

  //** Vars
  const userAvatar = (user && user.photoProfileUrl) || defaultAvatar

  // ** On Group Item Click
  const onCollapseClick = () => {    
    setIsOpen(!isOpen)
  }

  return (
    <li
      className={classnames({
        'navigation-header': false,
        'nav-item': false,
        'pl-2': true,
        'pt-2': false,
        'pb-2': false
      })}
      onClick={e => onCollapseClick()}
    >     
    <UncontrolledDropdown direction="up">
      <DropdownToggle
        tag="div"
        className="d-flex align-items-center cursor-pointer"
        style={{ position: 'relative', zIndex: 1050 }}
      >
        <Avatar img={userAvatar} imgHeight='40' imgWidth='40' status='online' />
        <div className="profile-info d-flex flex-column ml-2">
          <span className="fw-bold">{user?.name}</span>
          <small className="text-muted pr-1">{currentFacility?.name}</small>
        </div>
      </DropdownToggle>

      {/* 👇 render outside the sidebar */}
      <DropdownMenu container="body">
        <DropdownItem className="w-200 d-flex align-items-center" tag={Link} to='/account-settings'>
          <User size={20} />
          <span className="align-middle pl-0">Go To Profile</span>
        </DropdownItem>
        <DropdownItem className="w-100 d-flex align-items-center" tag={Link} to='/login' onClick={() => dispatch(handleLogout())}>
          <LogOut size={20} />
          <span className="align-middle pl-0">Log out</span>
        </DropdownItem>
      </DropdownMenu>
    </UncontrolledDropdown>
    </li>
  )
}

export default Profile

