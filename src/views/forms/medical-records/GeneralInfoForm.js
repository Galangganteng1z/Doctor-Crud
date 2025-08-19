import { Fragment, useState, useEffect } from 'react'
import { ArrowRight } from 'react-feather'
import { Label, FormGroup, Row, Col, Input, Form, Button } from 'reactstrap'
import AsyncSelect from 'react-select/async'
import CardPreview from '@src/views/components/medicalRecord/CardPreview.js'
import '@styles/base/pages/medical-records/add.scss'
import { getData as getDataUnit } from '@src/store/units/actions/index.js'
import { getData as getDataDoctor } from '@src/store/doctors/actions/index.js'
import { useSelector, useDispatch } from 'react-redux'


const GeneralInfoForm = ({ stepper, type }) => {
  const formatDateTimeLocal = (date = new Date()) => {
    const iso = date.toISOString().split('T')
    return `${iso[0]}T${iso[1].split('Z')[0]}`
  }
  
  // ** Store Vars
  const dispatch = useDispatch()
  const storeUnit = useSelector(state => state.units)
  const storeDoctor = useSelector(state => state.doctors)
  const storeMedicalRecord = useSelector(state => state.medicalRecords)
  const [selectedUnit, setSelectedUnit] = useState(null)
  const [selectedDoctor, setSelectedDoctor] = useState(null)

  // new states for datetime inputs
  const [startAt, setStartAt] = useState(formatDateTimeLocal())
  const [arrivedAt, setArrivedAt] = useState(formatDateTimeLocal())
  const [registrationAt, setRegistrationAt] = useState(formatDateTimeLocal())

  useEffect(() => {
    dispatch({
      type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
      startAt: formatDateTimeLocal(),
      arrivedAt: formatDateTimeLocal(),
      registrationAt: formatDateTimeLocal()
    })
  }, [])

   const loadUnitOptions = (inputValue, callback) => {    
    dispatch(getDataUnit({
      page: 1,
      limit: 100,
      q: inputValue
    }))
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
      console.log('Selected UUID:', selectedOption.value)
      console.log('Selected Name:', selectedOption.label)
      console.log('Selected Code:', selectedOption.code)
      console.log('Selected Description:', selectedOption.description)
      setSelectedUnit({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })
      
      // Update data on store
      dispatch({
        type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
        unitUUID: selectedOption.value
      })

      dispatch({
        type: 'UPDATE_SELECTED_UNIT',
        unit: {
          uuid: selectedOption.value,
          name: selectedOption.label,
          code: selectedOption.code,
          description: selectedOption.description
        }
      })
    } else {
      setSelectedUnit(null)
      console.log('Selection cleared')
    }
  }

  const loadDoctorOptions = (inputValue, callback) => {    
    dispatch(getDataDoctor({
      page: 1,
      limit: 100,
      q: inputValue
    }))
    .then(list => {
      callback([...list])
    })
  }

  const handleInputDoctor = newValue => {
    const val = newValue
    return val
  }

  const selectDoctor = selectedOption => {
    if (selectedOption) {
      console.log('Selected UUID:', selectedOption.value)
      console.log('Selected Name:', selectedOption.label)   
      console.log(selectedOption)   
      setSelectedDoctor({
        value: selectedOption.value,
        label: selectedOption.label,
        imageUrl: selectedOption.imageUrl,
        sip: selectedOption.sip
      })

      // Update data on store
      dispatch({
        type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
        doctorUUID: selectedOption.value
      })

      dispatch({
        type: 'UPDATE_SELECTED_DOCTOR',
        doctor: {
          uuid: selectedOption.value,
          name: selectedOption.label,
          imageUrl: selectedOption.imageUrl,
          sip: selectedOption.sip
        }
      })
    } else {
      setSelectedDoctor(null)
      console.log('Selection cleared')
    }
  }

  const onChangeStartAt = (e) => {
    setStartAt(e.target.value)
    // Update data on store
    dispatch({
      type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
      startAt: e.target.value
    })
  }

  const onChangeArrivedAt = (e) => {
    setArrivedAt(e.target.value)
    // Update data on store
    dispatch({
      type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
      arrivedAt: e.target.value
    })
  }

  const onChangeRegistrationAt = (e) => {
    setRegistrationAt(e.target.value)
    // Update data on store
    dispatch({
      type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
      registrationAt: e.target.value
    })
  }

  const nextPage = () => {
    dispatch({
      type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
      startAt,
      arrivedAt,
      registrationAt
    })
    stepper.next()
  }
  
  return (
    <Fragment>      
      <Form onSubmit={e => e.preventDefault()}>
        <Row>
          <Col md='6'>
            <FormGroup>            
              <Label className='form-label' for={`unit-${type}`}>Unit</Label>
              <AsyncSelect
                isClearable={true}              
                className='react-select'
                classNamePrefix='select'
                name='callback-react-select'
                loadOptions={loadUnitOptions}
                defaultOptions
                onInputChange={handleInputUnit}
                onChange={selectUnit}
                // theme={selectThemeColors}
              />            
            </FormGroup>
            <FormGroup>            
              <Label className='form-label' for={`doctor-${type}`}>Doctor</Label>
              <AsyncSelect
                isClearable={true}
                className='react-select'
                classNamePrefix='select'
                name='callback-react-select'
                loadOptions={loadDoctorOptions}
                defaultOptions
                onInputChange={handleInputDoctor}
                onChange={selectDoctor}
              />            
            </FormGroup>
            <FormGroup>
              <Label className='form-label' for={`start-at-${type}`}>
                Start At
              </Label>
              <Input type='datetime-local' name='startAt' id={`start-at`} placeholder='Start At' value={startAt}  onChange={onChangeStartAt}/>
            </FormGroup>
            <FormGroup>
              <Label className='form-label' for={`arrived-at-${type}`}>
                Arrived At
              </Label>
              <Input type='datetime-local' name='arrivedAt' id={`arrived-at`} placeholder='Arrived At' value={arrivedAt}  onChange={onChangeArrivedAt}/>
            </FormGroup>
            <FormGroup>
              <Label className='form-label' for={`registration-at-${type}`}>
                Registration At
              </Label>
              <Input type='datetime-local' name='registrationAt' id={`registration-at`} placeholder='Registration At' value={registrationAt}  onChange={onChangeRegistrationAt}/>
            </FormGroup>
          </Col>    

          {selectedDoctor && (
            <Col md='3'>
              <CardPreview
                title={selectedDoctor.label}
                imageUrl={selectedDoctor.imageUrl}
                subtitle={selectedDoctor.sip}
                buttonText='View Doctor'
              />
            </Col>  
           )}

          {selectedUnit && (
            <Col md='3'>
              <CardPreview
                title={selectedUnit.label}
                subtitle={selectedUnit.description}
                buttonText='View Unit'
              />          
            </Col>
          )}
              
        </Row>
    
        <div className='d-flex justify-content-end'>         
          <Button.Ripple 
            color='primary' 
            className='btn-next' 
            onClick={nextPage}
            disabled={
              !selectedUnit ||
              !selectedDoctor ||
              !startAt ||
              !arrivedAt ||
              !registrationAt
            }
          >
            <span className='align-middle d-sm-inline-block d-none'>Next</span>
            <ArrowRight size={14} className='align-middle ml-sm-25 ml-0'></ArrowRight>
          </Button.Ripple>
        </div>
      </Form>
    </Fragment>
  )
}

export default GeneralInfoForm
