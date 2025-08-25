import { Fragment, useState } from 'react'
import { TabContent, TabPane, Nav, NavItem, NavLink, Row, Col, Card, CardBody } from 'reactstrap'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import InfoForm from './InfoForm'
import ConditionForm from './ConditionForm'
import ObservationForm from './ObservationForm'
import ProcedureForm from './ProcedureForm'
import AllergyForm from './AllergyForm'
import FamilyMemberHistoryRepeaterForm from './FamilyMemberHistoryRepeaterForm'

const CPPTForm = ({ activeTab, setActiveTab }) => {
    const toggle = tab => {
        if (activeTab !== tab) {
          setActiveTab(tab)
        }
      }     

    return (
        <Card title='Tabs with icons'>
        <CardBody>
            <Row>
            <Col>
                <Fragment>
                <Nav tabs>
                    <NavItem>
                    <NavLink
                        active={activeTab === '1'}
                        onClick={() => {
                        toggle('1')
                        }}
                    >
                        Info
                    </NavLink>
                    </NavItem>
                    <NavItem>
                    <NavLink
                        active={activeTab === '2'}
                        onClick={() => {
                        toggle('2')
                        }}
                    >
                        Conditions
                    </NavLink>
                    </NavItem>               
                    <NavItem>
                    <NavLink
                        active={activeTab === '3'}
                        onClick={() => {
                        toggle('3')
                        }}
                    >
                        Observations
                    </NavLink>
                    </NavItem>
                    <NavItem>
                    <NavLink
                        active={activeTab === '4'}
                        onClick={() => {
                        toggle('4')
                        }}
                    >
                        Procedures
                    </NavLink>
                    </NavItem>
                    <NavItem>
                    <NavLink
                        active={activeTab === '5'}
                        onClick={() => {
                        toggle('5')
                        }}
                    >
                        Allergies
                    </NavLink>
                    </NavItem>
                    <NavItem>
                    <NavLink
                        active={activeTab === '6'}
                        onClick={() => {
                        toggle('6')
                        }}
                    >
                        Family Member History
                    </NavLink>
                    </NavItem>
                </Nav>
                <TabContent className='py-50' activeTab={activeTab}>
                    <TabPane tabId='1'>         
                        <InfoForm/>                       
                    </TabPane>
                    <TabPane tabId='2'>    
                        <ConditionForm/>
                    </TabPane>
                    <TabPane tabId='3'>                  
                        <ObservationForm/>
                    </TabPane>
                    <TabPane tabId='4'>   
                        <ProcedureForm/>
                    </TabPane>
                    <TabPane tabId='5'>    
                        <AllergyForm/>              
                    </TabPane>
                    <TabPane tabId='6'>                  
                        <FamilyMemberHistoryRepeaterForm/>
                    </TabPane>
                </TabContent>
                </Fragment>
            </Col>
            </Row>    
        </CardBody>  
        </Card>    
    )
}

export default CPPTForm