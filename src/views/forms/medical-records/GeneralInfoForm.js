import { Fragment, useState, useEffect } from 'react'
import { ArrowRight } from 'react-feather'
import { Label, FormGroup, Row, Col, Input, Form, Button, CustomInput } from 'reactstrap'
import AsyncSelect from 'react-select/async'
import '@styles/base/pages/medical-records/add.scss'
import { getData as getDataUnit } from '@src/store/units/actions/index.js'
import { getData as getDataReference, getDataEncounterPatientTypeOptions } from '@src/store/references/actions/index.js'
import { getDataOnly as getDataDoctor } from '@src/store/doctors/actions/index.js'
import { useDispatch } from 'react-redux'
import { formatDateTimeLocal } from '@src/utility/date/date.js'
import { useFacility } from '@src/utility/context/FacilityContext'

const GeneralInfoForm = ({ stepper, type }) => { 
  // ** Store Vars
  const dispatch = useDispatch()  
  const [selectedUnit, setSelectedUnit] = useState(null)
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [selectedPatientType, setSelectedPatientType] = useState("outpatient")

  const [encounterClass, setEncounterClass] = useState(null)
  const [admitSource, setAdmitSource] = useState(null)
  const [dietPreference, setDietPreference] = useState(null)
  const [specialArrangement, setSpecialArrangement] = useState(null)
  const [serviceClass, setServiceClass] = useState(null)
  const [encounterPatientType, setEncounterPatientType] = useState(null)

  // ** Hooks
  const { currentFacility } = useFacility()

  // new states for datetime inputs
  const [startAt, setStartAt] = useState(formatDateTimeLocal())
  const [arrivedAt, setArrivedAt] = useState(formatDateTimeLocal())
  const [registrationAt, setRegistrationAt] = useState(formatDateTimeLocal())

  useEffect(() => {
    dispatch({
      type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
      startAt: formatDateTimeLocal(),
      arrivedAt: formatDateTimeLocal(),
      registrationAt: formatDateTimeLocal(),
      patientType: 'outpatient'
    })
  }, [])

  const loadUnitOptions = (inputValue, callback) => {    
    getDataUnit({
      page: 1,
      limit: 100,
      q: inputValue,
      facility: currentFacility?.uuid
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

  // Doctor
  const loadDoctorOptions = (inputValue, callback) => {    
    getDataDoctor({
      page: 1,
      limit: 100,
      q: inputValue,
      facility: currentFacility?.uuid
    })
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


  // Encounter Class
  const loadClassOptions = (inputValue, callback) => {    
    getDataReference({
      page: 1,
      limit: 100,
      q: inputValue,
      type: 'HospitalizationClass'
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

  const selectClass = selectedOption => {
    if (selectedOption) {
      setEncounterClass({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })
           
      // Update data on store
      dispatch({
        type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
        encounterClassID: selectedOption.value
      })

      dispatch({
        type: 'UPDATE_SELECTED_ENCOUNTER_CLASS',
        encounterClass: {
          uuid: selectedOption.value,
          name: selectedOption.label,
          code: selectedOption.code,
          description: selectedOption.description
        }
      })
    } else {
      setEncounterClass(null)
    }
  }

  const handleInputClass = newValue => {
    const val = newValue
    return val
  }

  // Admit Source
  const loadAdmitSourceOptions = (inputValue, callback) => {    
    getDataReference({
      page: 1,
      limit: 100,
      q: inputValue,
      type: 'AdmitSource'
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

  const selectAdmitSource = selectedOption => {
    if (selectedOption) {
      setAdmitSource({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })
      
      // Update data on store
      dispatch({
        type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
        admitSourceID: selectedOption.value
      })

      dispatch({
        type: 'UPDATE_SELECTED_ADMIT_SOURCE',
        admitSource: {
          uuid: selectedOption.value,
          name: selectedOption.label,
          code: selectedOption.code,
          description: selectedOption.description
        }
      })
    } else {
      setAdmitSource(null)
    }
  }

  const handleInputAdmitSource = newValue => {
    const val = newValue
    return val
  }

  // Diet Preference
  const loadDietPreferenceOptions = (inputValue, callback) => {    
    getDataReference({
      page: 1,
      limit: 100,
      q: inputValue,
      type: 'DietPreference'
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

  const selectDietPreference = selectedOption => {
    if (selectedOption) {
      setDietPreference({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })
      
      // Update data on store
      dispatch({
        type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
        dietPreferenceID: selectedOption.value
      })

      dispatch({
        type: 'UPDATE_SELECTED_DIET_PREFERENCE',
        dietPreference: {
          uuid: selectedOption.value,
          name: selectedOption.label,
          code: selectedOption.code,
          description: selectedOption.description
        }
      })
    } else {
      setDietPreference(null)
    }
  }

  const handleInputDietPreference = newValue => {
    const val = newValue
    return val
  }


  // Special Arrangement
  const loadSpecialArrangementOptions = (inputValue, callback) => {    
    getDataReference({
      page: 1,
      limit: 100,
      q: inputValue,
      type: 'SpecialArrangement'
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

  const selectSpecialArrangement = selectedOption => {
    if (selectedOption) {
      setSpecialArrangement({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })
      
      // Update data on store
      dispatch({
        type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
        specialArrangementID: selectedOption.value
      })

      dispatch({
        type: 'UPDATE_SELECTED_SPECIAL_ARRANGEMENT',
        specialArrangement: {
          uuid: selectedOption.value,
          name: selectedOption.label,
          code: selectedOption.code,
          description: selectedOption.description
        }
      })
    } else {
      setSpecialArrangement(null)
    }
  }

  const handleInputSpecialArrangement = newValue => {
    const val = newValue
    return val
  }


  // Service Class
  const loadServiceClassOptions = (inputValue, callback) => {    
    getDataReference({
      page: 1,
      limit: 100,
      q: inputValue,
      type: 'ServiceClass'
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

  const selectServiceClass = selectedOption => {
    if (selectedOption) {
      setServiceClass({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })
      
      // Update data on store
      dispatch({
        type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
        serviceClassID: selectedOption.value
      })

      dispatch({
        type: 'UPDATE_SELECTED_SERVICE_CLASS',
        serviceClass: {
          uuid: selectedOption.value,
          name: selectedOption.label,
          code: selectedOption.code,
          description: selectedOption.description
        }
      })
    } else {
      setServiceClass(null)
    }
  }

  const handleInputServiceClass = newValue => {
    const val = newValue
    return val
  }


  // Encounter Patient Type
   // Special Arrangement
   const loadEncounterPatientTypeOptions = (inputValue, callback) => {    
    getDataEncounterPatientTypeOptions({
      page: 1,
      limit: 100,
      q: inputValue   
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

  const selectEncounterPatientType = selectedOption => {
    if (selectedOption) {
      setEncounterPatientType({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })
      
      // Update data on store
      dispatch({
        type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
        encounterPatientTypeID: selectedOption.value
      })
     
    } else {
      setEncounterPatientType(null)
    }
  }

  const handleInputEncounterPatientType = newValue => {
    const val = newValue
    return val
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
  
  const handleChangePatientType = (e) => {
    setSelectedPatientType(e.target.id) // or e.target.value if you pass value
    dispatch({
      type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
      patientType: e.target.id
    })
    console.log("Selected:", e.target.id)
  }


  return (
    <Fragment>      
      <Form onSubmit={e => e.preventDefault()}>
        <Row>
          <Col md='4'>
            <FormGroup>
              <Label className='form-label' for={`encounter-type}`}>Encounter Type</Label><br/>
              <CustomInput type='radio' id='outpatient' name='customRadio' inline label='Outpatient' checked={selectedPatientType === "outpatient"} onChange={handleChangePatientType}/>
              <CustomInput type='radio' id='inpatient' name='customRadio' inline label='Inpatient' checked={selectedPatientType === "inpatient"} onChange={handleChangePatientType}/>
            </FormGroup>
          </Col>
          <Col md='4'>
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
          </Col>
          <Col md='4'>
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
          </Col>
          <Col md='4'>
            <FormGroup>
              <Label className='form-label' for={`start-at-${type}`}>
                Start At
              </Label>
              <Input type='datetime-local' name='startAt' id={`start-at`} placeholder='Start At' value={startAt}  onChange={onChangeStartAt}/>
            </FormGroup>
          </Col>
          <Col md='4'>
            <FormGroup>
              <Label className='form-label' for={`arrived-at-${type}`}>
                Arrived At
              </Label>
              <Input type='datetime-local' name='arrivedAt' id={`arrived-at`} placeholder='Arrived At' value={arrivedAt}  onChange={onChangeArrivedAt}/>
            </FormGroup>
          </Col>
          <Col md='4'>
            <FormGroup>
              <Label className='form-label' for={`registration-at-${type}`}>
                Registration At
              </Label>
              <Input type='datetime-local' name='registrationAt' id={`registration-at`} placeholder='Registration At' value={registrationAt}  onChange={onChangeRegistrationAt}/>
            </FormGroup>
          </Col>

          <Col md='4'>
            <FormGroup>            
              <Label className='form-label' for={`patientType`}>Patient Type</Label>
              <AsyncSelect
                isClearable={true}
                className='react-select'
                classNamePrefix='select'
                name='callback-react-select'
                loadOptions={loadEncounterPatientTypeOptions}
                defaultOptions
                onInputChange={handleInputEncounterPatientType}
                onChange={selectEncounterPatientType}
              />            
            </FormGroup>
          </Col>

          <Col md='4'>
            <FormGroup>            
              <Label className='form-label' for={`class`}>Class</Label>
              <AsyncSelect
                isClearable={true}
                className='react-select'
                classNamePrefix='select'
                name='callback-react-select'
                loadOptions={loadClassOptions}
                defaultOptions
                onInputChange={handleInputClass}
                onChange={selectClass}
              />            
            </FormGroup>
          </Col>
          <Col md='4'>
            <FormGroup>            
              <Label className='form-label' for={`adminSource`}>Admin Source</Label>
              <AsyncSelect
                isClearable={true}
                className='react-select'
                classNamePrefix='select'
                name='callback-react-select'
                loadOptions={loadAdmitSourceOptions}
                defaultOptions
                onInputChange={handleInputAdmitSource}
                onChange={selectAdmitSource}
              />            
            </FormGroup>
          </Col>
          <Col md='4'>
            <FormGroup>            
              <Label className='form-label' for={`dietPreference`}>Diet Preference</Label>
              <AsyncSelect
                isClearable={true}
                className='react-select'
                classNamePrefix='select'
                name='callback-react-select'
                loadOptions={loadDietPreferenceOptions}
                defaultOptions
                onInputChange={handleInputDietPreference}
                onChange={selectDietPreference}
              />            
            </FormGroup>
          </Col>
          <Col md='4'>
            <FormGroup>            
              <Label className='form-label' for={`specialArrangement`}>Special Arrangement</Label>
              <AsyncSelect
                isClearable={true}
                className='react-select'
                classNamePrefix='select'
                name='callback-react-select'
                loadOptions={loadSpecialArrangementOptions}
                defaultOptions
                onInputChange={handleInputSpecialArrangement}
                onChange={selectSpecialArrangement}
              />            
            </FormGroup>
          </Col>
          <Col md='4'>
            <FormGroup>            
              <Label className='form-label' for={`serviceClass`}>Service Class</Label>
              <AsyncSelect
                isClearable={true}
                className='react-select'
                classNamePrefix='select'
                name='callback-react-select'
                loadOptions={loadServiceClassOptions}
                defaultOptions
                onInputChange={handleInputServiceClass}
                onChange={selectServiceClass}
              />            
            </FormGroup>
          </Col>
      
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
              !registrationAt ||
              !encounterPatientType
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
