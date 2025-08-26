import { ArrowLeft, Calendar, Edit, Save, UserCheck } from 'react-feather'
import { Row, Col, Card, CardTitle, FormFeedback, Button, FormGroup, Label, Form } from 'reactstrap'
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
import { transfer } from '@src/store/medical-records/actions/index.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { getData as getDataUnit } from '@src/store/units/actions/index.js'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

const TransferUnit = ({medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID}) => {    
  const MySwal = withReactContent(Swal)
    const dispatch = useDispatch()
    const storeMedicalRecordUnitData = useSelector(state => state.medicalRecords?.medicalRecordUnitData)    
    const notifyTransferToNewUnit = useSelector(state => state.medicalRecords?.notifyTransferToNewUnit)    

    const newMedicalRecordEncounterUUID = useSelector(state => state.medicalRecords?.newMedicalRecordEncounterUUID)    
    const newMedicalRecordEncounterUnitUUID = useSelector(state => state.medicalRecords?.newMedicalRecordEncounterUnitUUID)    
    const [selectedUnit, setSelectedUnit] = useState(null)
    const [selectedDoctor, setSelectedDoctor] = useState({ value: storeMedicalRecordUnitData?.doctorUUID ?? '', label: storeMedicalRecordUnitData?.doctorName ?? '' })    

   const loadUnitOptions = (inputValue, callback) => {        
    getDataUnit({
      page: 1,
      limit: 100,
      q: inputValue
    })
    .then(list => {
      callback([...list])
    })
  }

  const handleInputUnit = newValue => {
    const val = newValue
    return val
  }

  const selectUnit = selectedOption => {
    if (selectedOption) {      
      setSelectedUnit({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })           
    } else {
      setSelectedUnit(null)
      console.log('Selection cleared')
    }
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
    if (selectedOption) {      
      setSelectedDoctor({ value: selectedOption.value, label: selectedOption.label })        
    } else {
      setSelectedDoctor(null)
      console.log('Selection cleared')
    }
  } 

  // Show Success Transfer Unit
  useEffect(() => {
    if (notifyTransferToNewUnit) {                
      MySwal.fire({
        title: 'Success!',
        text: 'Transfered to New Unit',
        icon: 'success',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      }).then((result) => {
        if (result.isConfirmed) {
          dispatch({
            type: 'CLEAR_TRANSFER_TO_NEW_UNIT'       
          })   

          window.location.href = `/medical-records/encounter/${newMedicalRecordEncounterUUID}/medical-record-unit/${newMedicalRecordEncounterUnitUUID}`
        }
      })                
    }
  }, [notifyTransferToNewUnit])

  const transferUnit = () => {
    const data = {
      newUnitUUID : selectedUnit.value,
      doctorUUID: selectedDoctor.value
    }
    console.log(data)

    return MySwal.fire({
      title: `Are you sure to transfer patient to ${selectedUnit.label}?`,
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, transfer it!',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ml-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        dispatch(transfer({
          medicalRecordEncounterUUID,
          medicalRecordEncounterUnitUUID,
          data
        }))
      }
    })
  }

  return <Card title='Tabs with icons' className="pl-2 pr-2 pt-2 pb-2">        
    <Row>
        <Col className='d-flex justify-content-between align-items-start'>
            <CardTitle tag='h4'>Transfer Unit</CardTitle>               
        </Col>
    </Row>
    <Row>
        <Col md='6'>    
          <FormGroup>
            <Label className='form-label' for={`unit`}>Unit</Label>
            <AsyncSelect
                isClearable={true}              
                className='react-select'
                classNamePrefix='select'
                name='unit'
                loadOptions={loadUnitOptions}
                defaultOptions
                onInputChange={handleInputUnit}
                onChange={selectUnit}                  
            />                 
          </FormGroup>                                   
        </Col>
        <Col md='6'>
          <FormGroup>
            <Label className='form-label' for='doctor'>Doctor</Label>
            <AsyncSelect
                isClearable
                className='react-select'
                classNamePrefix='select'
                name='doctor'
                loadOptions={loadDoctorOptions}
                defaultOptions
                onInputChange={handleInputDoctor}
                onChange={selectDoctor}                  
                value={selectedDoctor ?? null}
            />                 
          </FormGroup>                  
        </Col>
        <Col md='12' className='d-flex justify-content-end'>
          <FormGroup>
            <Button.Ripple color='success'type='submit' disabled={!selectedDoctor || !selectedUnit} onClick={transferUnit}>
              <Save size={14} />
              <span className='align-middle ml-25'>Transfer</span>
            </Button.Ripple>
          </FormGroup>
        </Col>
    </Row>                     
  </Card>
}

export default TransferUnit

