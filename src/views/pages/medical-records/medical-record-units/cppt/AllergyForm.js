import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import Textarea from './textarea'
import { Col, Row } from 'reactstrap'
import { useDispatch } from 'react-redux'
import { store } from '@src/redux/storeConfig/store.js'

const AllergyForm = () => {    
    const dispatch = useDispatch()    

    const allergyCPPT = store.getState().medicalRecords.currentCPPT?.allergy

    return <>      
        <Row>            
            <Col md='6'>
                <Textarea
                    label='Environment'
                    placeholder='Environment' 
                    id={`environment`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ type: 'UPDATE_CPPT_DATA_FORM', allergy : { environment: e.target.value } })
                    }}
                    defaultValue={allergyCPPT?.environment}
                />
            </Col>  
            <Col md='6'>
                <Textarea
                    label='Food'
                    placeholder='Food' 
                    id={`food`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ type: 'UPDATE_CPPT_DATA_FORM', allergy : { food: e.target.value } })
                    }}
                    defaultValue={allergyCPPT?.food}
                />
            </Col>      
            <Col md='12'>
                <Textarea
                    label='Medicine'
                    placeholder='Medicine' 
                    id={`medicine`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ type: 'UPDATE_CPPT_DATA_FORM', allergy : { medicine: e.target.value } })
                    }}
                    defaultValue={allergyCPPT?.medicine}
                />
            </Col>           
        </Row>      
    </>
}

export default AllergyForm