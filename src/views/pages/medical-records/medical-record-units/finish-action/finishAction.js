import { Row, Col, Card, CardTitle, Form, Button, FormGroup, Label, Input, CardBody, FormFeedback } from 'reactstrap'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import { useSelector, useDispatch } from 'react-redux'
import { useState, useEffect } from 'react'
import { formatDate } from '@src/utility/date/date.js'
import AsyncSelect from 'react-select/async'
import { getDetailMedicalRecordUnit, getDetailMedicalRecord, finishMedicalRecord } from '@src/store/medical-records/actions/index.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { getData as getDataReference } from '@src/store/references/actions/index.js'

const FinishAction = ({ medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID }) => {
    const MySwal = withReactContent(Swal)
    const dispatch = useDispatch()             
    const [checkoutAt, setFinishAt] = useState(null)  
    const [dischargeDisposition, setDischargeDisposition] = useState(null)
         
    const storeMedicalRecordEncounterData = useSelector(state => state.medicalRecords?.medicalRecordEncounterData)  

    const onChangeCheckoutAt = (e) => {
        setFinishAt(e.target.value)        
    }

    const storeMedicalRecord = useSelector(state => state.medicalRecords)

    const SignupSchema = yup.object().shape({
        checkoutAt: yup
          .string()
          .required("Finish time is required")
          .test("is-valid-date", "Invalid date format", value => !isNaN(new Date(value).getTime()))
      })

    const { register, errors, handleSubmit } = useForm({ mode: 'onChange', resolver: yupResolver(SignupSchema) })

    const onSubmit = data => {            
        return MySwal.fire({
            title: 'Are you sure to finish this medical record?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            customClass: {
                confirmButton: 'btn btn-primary',
                cancelButton: 'btn btn-outline-danger ml-1'
            },
            buttonsStyling: false
        }).then(function (result) {
            if (result.value) {                         
                dispatch(finishMedicalRecord({ medicalRecordEncounterUUID, data: {checkoutAt: formatDate(data.checkoutAt), dischargeDispositionID: dischargeDisposition?.value} }))       
            }
        })
    }

    // Admit Source
    const loadDischargeDispositionOptions = (inputValue, callback) => {    
        getDataReference({
            page: 1,
            limit: 100,
            q: inputValue,
            type: 'DischargeDisposition'
        })
        .then(list => {
        list = list?.data?.map(el => ({
            ...el,
            value: el.id,
            label: el.name
        }))
        callback([...list])
        })
    }

    const selectDischargeDisposition = selectedOption => {
        if (selectedOption) {
            setDischargeDisposition({
                value: selectedOption.value,
                label: selectedOption.label,
                code: selectedOption.code,
                description: selectedOption.description
            })
                
        } else {
            setDischargeDisposition(null)
        }
    }

    const handleInputDischargeDisposition = newValue => {
        const val = newValue
        return val
    }


    useEffect(() => {
        if (storeMedicalRecord.notifyFinishMedicalRecord) {
            MySwal.fire({
                icon: 'success',
                title: 'Finished!',
                text: 'Medical record is finished',
                customClass: {
                    confirmButton: 'btn btn-success'
                }
            })
            dispatch({
                type: 'CLEAR_FINISH_MEDICAL_RECORD'
            })
            dispatch(getDetailMedicalRecordUnit({
                medicalRecordEncounterUUID,
                medicalRecordEncounterUnitUUID
            }))
        
            dispatch(getDetailMedicalRecord({
                medicalRecordEncounterUUID
            }))
        }
    }, [storeMedicalRecord.notifyFinishMedicalRecord])    

    useEffect(() => {
        if (storeMedicalRecord.notifyFailedFinishMedicalRecord) {
            MySwal.fire({
                icon: 'danger',
                title: 'Failed!',
                text: 'Failed to finish Medical record',
                icon: 'error',
                customClass: {
                    confirmButton: 'btn btn-primary'
                }
            })
            dispatch({
                type: 'CLEAR_FINISH_MEDICAL_RECORD'
            })
        }
    }, [storeMedicalRecord.notifyFailedFinishMedicalRecord]) 
    
    return storeMedicalRecordEncounterData?.checkoutAt ? <></> : <Card title='Tabs with icons'>
         <CardBody>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                    <Col className='d-flex justify-content-between align-items-start'>
                        <CardTitle tag='h4'>Action on Medical Record</CardTitle>             
                    </Col>
                </Row>
                <Row>                
                    <Col md='4'>
                        <FormGroup>
                            <Label className='form-label' for='finish-at'>Checkout Time</Label>
                            <Input
                                type='datetime-local'
                                name='checkoutAt'
                                id='checkout-at'
                                placeholder='Checkout Time'
                                value={checkoutAt || ''} 
                                onChange={onChangeCheckoutAt}
                                innerRef={register({ required: true })}
                                invalid={errors.checkoutAt && true}
                            />
                            {errors && errors.checkoutAt && <FormFeedback>{errors.checkoutAt.message}</FormFeedback>}
                        </FormGroup>     
                    </Col> 
                    <Col md='4'>
                        <FormGroup>            
                        <Label className='form-label' for={`adminSource`}>Discharge Disposition</Label>
                        <AsyncSelect
                            isClearable={true}
                            className='react-select'
                            classNamePrefix='select'
                            name='callback-react-select'
                            loadOptions={loadDischargeDispositionOptions}
                            defaultOptions
                            onInputChange={handleInputDischargeDisposition}
                            onChange={selectDischargeDisposition}
                            menuPlacement="top"
                        />            
                        </FormGroup>
                    </Col> 
                    <Col>
                        <FormGroup>                            
                            <Button.Ripple className='mt-2' color='warning' type='submit'>
                                Procesed to Finish Medical Record
                            </Button.Ripple>                            
                        </FormGroup>
                    </Col>                        
                </Row>
            </Form>
        </CardBody>
    </Card>         
}

export default FinishAction

