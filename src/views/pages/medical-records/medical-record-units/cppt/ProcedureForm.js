import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import Textarea from './textarea'
import { Col, Row, Input, FormGroup, Label } from 'reactstrap'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { formatDateTimeLocal, formatDate } from '@src/utility/date/date.js'
import { store } from '@src/redux/storeConfig/store.js'

const ProcedureForm = () => {    
    const dispatch = useDispatch()    
    const procedureCPPT = store.getState().medicalRecords.currentCPPT?.procedure
    const [startAt, setStartAt] = useState(formatDateTimeLocal(procedureCPPT?.startAt || null))
    const [endAt, setEndAt] = useState(formatDateTimeLocal(procedureCPPT?.endAt || null))
  
    return <>      
        <Row>
            <Col md='6'>
                <FormGroup>
                    <Label className='form-label' for={`start-at`}>
                    Start At
                    </Label>
                    <Input type='datetime-local' name='startAt' id={`start-at`} placeholder='Start At' value={startAt} onChange={e => { setStartAt(e.target.value);  dispatch({ type: 'UPDATE_CPPT_DATA_FORM', procedure : { startAt: formatDate(e.target.value) } }) }}/>
                </FormGroup>          
            </Col>
            <Col md='6'>
                <FormGroup>
                    <Label className='form-label' for={`end-at`}>
                    End At
                    </Label>
                    <Input type='datetime-local' name='endAt' id={`end-at`} placeholder='End At' value={endAt} onChange={e => { setEndAt(e.target.value); dispatch({ type: 'UPDATE_CPPT_DATA_FORM', procedure : { endAt: formatDate(e.target.value) } }) }}/>
                </FormGroup>          
            </Col>
            <Col md='12'>
                <Textarea
                    label='Note'
                    placeholder='Note' 
                    id={`note`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ type: 'UPDATE_CPPT_DATA_FORM', procedure : { note: e.target.value } })
                    }}
                    defaultValue={procedureCPPT?.note}
                />
            </Col>           
        </Row>      
    </>
}

export default ProcedureForm