import { ArrowLeft, Calendar, Edit, Save, UserCheck } from 'react-feather'
import { CardText, Row, Col, Card, CardTitle, Media, Button, FormGroup, Label, Input } from 'reactstrap'
import Avatar from '@components/avatar'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import { useSelector, useDispatch } from 'react-redux'
import { Fragment, useState, useEffect } from 'react'
import { store } from '@src/redux/storeConfig/store.js'
import Textarea from '../cppt/textarea'
import { formatDateTimeLocal, formatDate } from '@src/utility/date/date.js'
import AsyncSelect from 'react-select/async'
import { getDataOnly as getDataDoctor } from '@src/store/doctors/actions/index.js'
import { updateMedicalRecordUnit, getMedicalRecordHistories } from '@src/store/medical-records/actions/index.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const GeneralInfoMedicalRecordUnit = () => {
    const MySwal = withReactContent(Swal)

    const dispatch = useDispatch() 
    const storeMedicalRecordUnitData = useSelector(state => state.medicalRecords?.medicalRecordUnitData)    
    const storeMedicalRecord = useSelector(state => state.medicalRecords)
    const storeMedicalRecordEncounterData = useSelector(state => state.medicalRecords?.medicalRecordEncounterData)  

    const [isEdit, setIsEdit] = useState(false)    
    const [registrationAt, setRegistrationAt] = useState(formatDateTimeLocal(storeMedicalRecordUnitData?.registrationAt || null))
    const [carePlan, setCarePlan] = useState(storeMedicalRecordUnitData?.carePlan || null)
    const [clinicalImpression, setClinicalImpression] = useState(storeMedicalRecordUnitData?.clinicalImpression || null)
    const [riskAssessment, setRiskAssessment] = useState(storeMedicalRecordUnitData?.riskAssessment || null)    
    const [doctor, setDoctor] = useState({ value: storeMedicalRecordUnitData?.doctorUUID ?? '', label: storeMedicalRecordUnitData?.doctorName ?? '' })

    const onEditGeneralInfo = () => {
        setIsEdit(true)
    }

    const onSaveGeneralInfo = () => {
        const data = {  
            doctorUUID: doctor.value,         
            registrationAt: formatDate(registrationAt),
            carePlan,
            clinicalImpression,
            riskAssessment
        }

        dispatch(updateMedicalRecordUnit({
            medicalRecordEncounterUUID: storeMedicalRecordUnitData.medicalRecordEncounterUUID,
            medicalRecordEncounterUnitUUID: storeMedicalRecordUnitData.medicalRecordEncounterUnitUUID,
            data
        }))
        
        setIsEdit(false)
    }   

    const onChangeRegistrationAt = e => {    
        const val = e.target.value    
        setRegistrationAt(val) // ✅ update local stat
    }

    const loadDoctorOptions = (inputValue, callback) => {    
        getDataDoctor({
            page: 1,
            limit: 100,
            q: inputValue
        })
        .then(list => {
            callback([...list])
        })
    }
    
    const handleInputDoctor = newValue => {
        return newValue
    }
    
    const selectDoctor = selectedOption => {
        setDoctor({ value: selectedOption.value, label: selectedOption.label })        
    }

    useEffect(() => {    
        if (storeMedicalRecord.notifyUpdateMedicalRecordUnit) {
            MySwal.fire({
                icon: 'success',
                title: 'Updated!',
                text: 'Medical Record has been updated.',
                customClass: {
                    confirmButton: 'btn btn-success'
            }
        }).then(() => {
            dispatch({
                type : 'CLEAR_DATA_MEDICAL_RECORD_UNIT_NOTIFICATION'
            })  
            // Reload the histories
            dispatch(getMedicalRecordHistories({ medicalRecordEncounterUUID: storeMedicalRecordUnitData.medicalRecordEncounterUUID }))          
          })
        }
    }, [storeMedicalRecord.notifyUpdateMedicalRecordUnit])    
    
    
    if (!isEdit) {
        return <Card title='Tabs with icons' className="pl-2 pr-2 pt-2">
            <Row>
                <Col className='d-flex justify-content-between align-items-start'>
                    <CardTitle tag='h4'>Medical Record on Unit</CardTitle>
                    { storeMedicalRecordEncounterData?.finishAt ? <></> : <Button color='link' className='p-0'>
                        <Edit size={18} onClick={onEditGeneralInfo}/>
                    </Button>}                    
                </Col>
            </Row>
            <Row>                    
                <Col md='4'>
                    <Media className='mb-1'>
                    <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
                    <Media body>
                        <h6 className='mb-0'>{storeMedicalRecordUnitData?.registrationAt ? new Date(storeMedicalRecordUnitData?.registrationAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
                        <small>Registration on this Unit</small>
                    </Media>
                    </Media>   
                </Col>                
                <Col md='4'>
                    <Media className='mb-1'>
                    <Avatar color='light-primary' className='rounded mr-1' icon={<UserCheck size={18} />} />
                    <Media body>
                        <h6 className='mb-0'>{storeMedicalRecordUnitData?.doctorName ?? '-'}</h6>
                        <small>Doctor on this Unit</small>
                    </Media>
                    </Media>   
                </Col>    
                <Col md='12 mb-2'>
                    <h6 className='mb-25'>Care Plan</h6>   
                    <CardText className='mb-25'>{storeMedicalRecordUnitData?.carePlan ? storeMedicalRecordUnitData?.carePlan : '-'}</CardText>
                </Col>
        
                <Col md='12 mb-2'>
                    <h6 className='mb-25'>Clinical Impression</h6>   
                    <CardText className='mb-25'>{storeMedicalRecordUnitData?.clinicalImpression ? storeMedicalRecordUnitData?.clinicalImpression : '-'}</CardText>
                </Col>
        
                <Col md='12 mb-2'>
                    <h6 className='mb-25'>Risk Assessment</h6>             
                    <CardText className='mb-25'>{storeMedicalRecordUnitData?.riskAssessment ? storeMedicalRecordUnitData?.riskAssessment : '-'}</CardText>
                </Col>
            </Row>
        </Card>
    } else {
        return <Card title='Tabs with icons' className="pl-2 pr-2 pt-2">
            <Row>
                <Col className='d-flex justify-content-between align-items-start'>
                    <CardTitle tag='h4'>Medical Record on Unit</CardTitle>
                    { storeMedicalRecordEncounterData?.finishAt ? <></> : <Button color='link' className='p-0'>
                        <Save size={18} onClick={onSaveGeneralInfo}/>
                    </Button>}                    
                </Col>
            </Row>
            <Row>                        
                <Col md='4'>
                    <FormGroup>
                        <Label className='form-label' for='recorded-at'>Registraton At</Label>
                        <Input
                            type='datetime-local'
                            name='registrationAt'
                            id='registration-at'
                            placeholder='Registraton At'
                            value={registrationAt || ''} 
                            onChange={onChangeRegistrationAt}
                        />
                    </FormGroup>     
                </Col>
                <Col md='4'>
                    <Label className='form-label' for='doctor'>Doctor</Label>
                    <AsyncSelect
                        isClearable
                        className='react-select'
                        classNamePrefix='select'
                        name='callback-react-select'
                        loadOptions={loadDoctorOptions}
                        defaultOptions
                        onInputChange={handleInputDoctor}
                        onChange={selectDoctor}
                        value={doctor ?? null}
                    />           
                </Col>
                <Col md='12'>
                    <Textarea
                        label='Care Plan'
                        placeholder='Care Plan' 
                        id={`care-plan`} 
                        maxLength={500}
                        onChange={e => {    
                            setCarePlan(e.target.value)                       
                        }}
                        defaultValue={carePlan}
                    />
                </Col>
                <Col md='12'>
                    <Textarea
                        label='Clinical Impression'
                        placeholder='Clinical Impression' 
                        id={`clinical-impression`} 
                        maxLength={500}
                        onChange={e => {    
                            setClinicalImpression(e.target.value)                       
                        }}
                        defaultValue={clinicalImpression}
                    />
                </Col>
                <Col md='12'>
                    <Textarea
                        label='Risk Assessment'
                        placeholder='Risk Assessment'
                        id={`risk-assessment`} 
                        maxLength={500}
                        onChange={e => {    
                            setRiskAssessment(e.target.value)                       
                        }}
                        defaultValue={riskAssessment}
                    />
                </Col>
            </Row>
        </Card>
    }
     
}

export default GeneralInfoMedicalRecordUnit

