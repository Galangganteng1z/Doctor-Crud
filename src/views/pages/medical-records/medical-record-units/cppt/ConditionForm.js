import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import Textarea from './textarea'
import { Col, Row } from 'reactstrap'
import { useDispatch } from 'react-redux'
import { store } from '@src/redux/storeConfig/store.js'

const ConditionForm = () => {    
    const dispatch = useDispatch() 
       
    const conditionCPPT = store.getState().medicalRecords.currentCPPT?.condition
    
    return <>        
        <Row>
            <Col md='6'>
                <Textarea
                    label='Chief Complaint'
                    placeholder='Chief Complaint' 
                    id={`chief-complaint`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ 
                            type: 'UPDATE_CPPT_DATA_FORM', 
                            condition: {
                                chiefComplaint: e.target.value
                            }
                        })   
                    }}
                    defaultValue={conditionCPPT?.chiefComplaint}
                />
            </Col>
            <Col md='6'>
                <Textarea
                    label='Associated Complaints'
                    placeholder='Associated Complaints' 
                    id={`associated-complaints`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ 
                            type: 'UPDATE_CPPT_DATA_FORM', 
                            condition: {
                                associatedComplaint: e.target.value
                            }
                        })   
                    }}
                    defaultValue={conditionCPPT?.associatedComplaint}
                />
            </Col>
            <Col md='6'>
                <Textarea
                    label='Past Medical History'
                    placeholder='Past Medical History' 
                    id={`past-medical-history`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ 
                            type: 'UPDATE_CPPT_DATA_FORM', 
                            condition: {
                                pastMedicalHistory: e.target.value
                            }
                        })   
                    }}
                    defaultValue={conditionCPPT?.pastMedicalHistory}
                />
            </Col>
            <Col md='6'>
                <Textarea
                    label='Present Illness'
                    placeholder='Present Illness' 
                    id={`present-illness`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ 
                            type: 'UPDATE_CPPT_DATA_FORM', 
                            condition: {
                                presentIllness: e.target.value
                            }
                        })   
                    }}
                    defaultValue={conditionCPPT?.presentIllness}
                />
            </Col>
            <Col md='6'>
                <Textarea
                    label='Prediction'
                    placeholder='Prediction' 
                    id={`prediction`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ 
                            type: 'UPDATE_CPPT_DATA_FORM', 
                            condition: {
                                prediction: e.target.value
                            }
                        })   
                    }}
                    defaultValue={conditionCPPT?.prediction}
                />
            </Col>
            <Col md='6'>
                <Textarea
                    label='Leaving Facility'
                    placeholder='Leaving Facility' 
                    id={`leaving-facility`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ 
                            type: 'UPDATE_CPPT_DATA_FORM', 
                            condition: {
                                leavingFacility: e.target.value
                            }
                        })   
                    }}
                    defaultValue={conditionCPPT?.leavingFacility}
                />
            </Col>
        </Row>      
    </>
}

export default ConditionForm