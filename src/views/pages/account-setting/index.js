import { Fragment, useState, useEffect } from 'react'
import Tabs from './Tabs'
import Breadcrumbs from '@components/breadcrumbs'
import GeneralTabContent from './GeneralTabContent'
import FacilityContent from './FacilityContent'
import { Row, Col, TabContent, TabPane, Card, CardBody } from 'reactstrap'
import { useDispatch, useSelector } from 'react-redux'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/pages/page-account-settings.scss'
import { getProfile } from '@src/store/authentication/actions/index.js'
import { toast } from 'react-toastify'
import Avatar from '@components/avatar'
import { Coffee } from 'react-feather'

const ToastSuccess = () => (
  <Fragment>
    <div className='toastify-header'>
      <div className='title-wrapper'>
        <Avatar size='sm' color='success' icon={<Coffee size={12} />} />
        <h6 className='toast-title font-weight-bold'>Success Update Profile</h6>
      </div>
    </div>
    <div className='toastify-body'>
      <span>You have successfully update your profile!</span>
    </div>
  </Fragment>
)

const ToastError = ({ name, role }) => (
  <Fragment>
    <div className='toastify-header'>
      <div className='title-wrapper'>
        <Avatar size='sm' color='danger' icon={<Coffee size={12} />} />
        <h6 className='toast-title font-weight-bold'>Oopss..</h6>
      </div>
    </div>
    <div className='toastify-body'>
      <span>Failed to Login!</span>
    </div>
  </Fragment>
)


const AccountSettings = () => {
  const dispatch = useDispatch()
  const [activeTab, setActiveTab] = useState('1')     
  const authentication = useSelector(state => state.authentication)

  const toggleTab = tab => {
    setActiveTab(tab)
  }

  useEffect(() => {
    dispatch(getProfile())
  }, [])


  useEffect(() => {
    if (authentication.notifySuccessUpdateProfile) {
      toast.success(<ToastSuccess />, {
        autoClose: 2000,
        hideProgressBar: true,
        closeButton: false,
        position: "top-right"
      })

      dispatch({ type: 'CLEAR_UPDATE_PROFILE' })
    }
  }, [authentication.notifySuccessUpdateProfile])

  return (
    <Fragment>
      <Breadcrumbs breadCrumbTitle='Account Settings' breadCrumbParent='Pages' breadCrumbActive='Account Settings' />      
      <Row>
        <Col className='mb-2 mb-md-0' md='3'>
          <Tabs activeTab={activeTab} toggleTab={toggleTab} />
        </Col>
        <Col md='9'>
          <Card>
            <CardBody>
              <TabContent activeTab={activeTab}>
                <TabPane tabId='1'>
                  <GeneralTabContent data={authentication?.account}/>
                </TabPane>
                <TabPane tabId='2'>
                  {/* <PasswordTabContent /> */}
                </TabPane>              
                <TabPane tabId='3'>
                  <FacilityContent  />
                </TabPane>                  
              </TabContent>
            </CardBody>
          </Card>
        </Col>
      </Row>      
    </Fragment>
  )
}

export default AccountSettings
