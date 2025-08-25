import { useState } from 'react'
import { X, Plus } from 'react-feather'
import { Form, Label, Row, Col, Button, FormGroup } from 'reactstrap'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import Repeater from '@components/repeater'
import Select from 'react-select'
import { v4 as uuidv4 } from 'uuid'
import Textarea from './textarea'
import RecordedAtInput from './recordedAtInput'
import { formatDateTimeLocal } from '@src/utility/date/date.js'

const ConditionForm = () => {
    const conditionTypeOptions = [
        { value: 'KeluhanUtama', label: 'Keluhan Utama' },
        { value: 'KeluhanPenyerta', label: 'Keluhan Penyerta' },
        { value: 'PenyakitPribadiTerdahulu', label: 'Penyakit Pribadi Terdahulu' },
        { value: 'PenyakitPribadiSekarang', label: 'Penyakit Pribadi Sekarang' },
        { value: 'Prediction', label: 'Prediction' },
        { value: 'LeavingFacility', label: 'Leaving Facility' }
    ]

    const [conditions, setConditions] = useState([{ id: uuidv4(), conditionType: 'KeluhanUtama', note: '', recordedAt: formatDateTimeLocal() }])

    const increaseCount = () => {
        setConditions(prev => [
        ...prev,
        { id: uuidv4(), conditionType: 'KeluhanUtama', note: '', recordedAt: formatDateTimeLocal() }
        ])
    }    

    const deleteForm = (id) => {
        setConditions(prev => prev.filter(c => c.id !== id))
    }

    const handleRecordedAtChange = (index, value) => {
        const updated = [...conditions]
        updated[index].recordedAt = value
        setConditions(updated)
    }

    return <>
        <Repeater count={conditions.length}>
            {i => {
                const cond = conditions[i]
                return (
                <Form key={cond.id}>
                    <Row>
                    <Col md={3}>                                                   
                        <FormGroup>
                            <Label>Condition Type</Label>
                            <Select                                
                                className='react-select'
                                classNamePrefix='select'
                                defaultValue={conditionTypeOptions[0]}
                                options={conditionTypeOptions}
                                isClearable={false}
                            />
                        </FormGroup>                              
                        <RecordedAtInput
                            value={cond.recordedAt}
                            onChange={(val) => handleRecordedAtChange(i, val)}
                        />                                                                                                                            
                    </Col>  
                    <Col md={8}>
                        <Textarea
                            label='Note'
                            placeholder='note' 
                            id={`note-${cond.id}`} 
                            maxLength={200}
                        />
                    </Col>                                                   
                    <Col md={1} className="d-flex align-items-center justify-content-center">
                        <Button.Ripple className='btn-icon' color='flat-danger' onClick={() => deleteForm(cond.id)} >
                        <X size={14} />                              
                        </Button.Ripple>
                    </Col>
                    <Col sm={12}>
                        <hr />
                    </Col>
                    </Row>
                </Form>
                )
            }                        
            }
        </Repeater>
        <Button.Ripple className='btn-icon' color='primary' size='sm' onClick={increaseCount}>
            <Plus size={14} />
            <span className='align-middle ml-25'>Add New</span>
        </Button.Ripple>
    </>
}

export default ConditionForm