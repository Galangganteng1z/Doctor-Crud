import { Fragment, useState, useEffect } from 'react'
import Tabs from './Tabs'
import Breadcrumbs from '@components/breadcrumbs'
import GeneralTabContent from './GeneralTabContent'
import FacilityContent from './FacilityContent'
import PasswordTabContent from './PasswordTabContent'
import { Row, Col, TabContent, TabPane, Card, CardBody } from 'reactstrap'
import { useDispatch, useSelector } from 'react-redux'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/pages/page-account-settings.scss'
import { getProfile } from '@src/store/authentication/actions/index.js'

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
                  <PasswordTabContent />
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
