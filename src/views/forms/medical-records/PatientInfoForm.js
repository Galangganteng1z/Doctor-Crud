import { Fragment, useState, useEffect } from 'react'
import Select from 'react-select'
import { ArrowLeft, ArrowRight, Check, Search } from 'react-feather'
import { Label, FormGroup, Row, Col, Form, Input, Button, CustomInput, Card, CardBody, CardText, InputGroup, InputGroupAddon, InputGroupText } from 'reactstrap'
import AsyncSelect from 'react-select/async'
import CardPreview from '@src/views/components/medicalRecord/CardPreview.js'
import '@styles/react/libs/react-select/_react-select.scss'
import { useSelector, useDispatch } from 'react-redux'
import { getData, getDataDetail as getDataDetailPatient } from '@src/store/patients/actions/index.js'
import { getData as getDataAreas } from '@src/store/areas/actions/index.js'
import { useFacility } from '@src/utility/context/FacilityContext'

const PatientInfoForm = ({ stepper, type }) => {
  const [isDeceased, setIsDeceased] = useState(false)
  const [isMultipleBirth, setMultipleBirth] = useState(false)
  const [isShowCreateNewPatient, setShowCreateNewPatient] = useState(false)  
  const dispatch = useDispatch()
  const storePatient = useSelector(state => state.patients)
  const storeArea = useSelector(state => state.areas)
  const storeMedicalRecord = useSelector(state => state.medicalRecords)
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [findPatientByKeyword, setFindPatientByKeyword] = useState('')
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [isDisabledNext, setDisabledNext] = useState(true)
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [selectedProvince, setSelectedProvince] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null)
  const [selectedDistrict, setSelectedDistrict] = useState(null)
  const [selectedVillage, setSelectedVillage] = useState(null)  

   // ** Hooks
   const { currentFacility } = useFacility()

  useEffect(() => {
    if (storeMedicalRecord.newlyPatient && 
      (storeMedicalRecord.newlyPatient.ihs || storeMedicalRecord.newlyPatient.nik || storeMedicalRecord.newlyPatient.passport || storeMedicalRecord.newlyPatient.familyCard) &&
      storeMedicalRecord.newlyPatient.fullName &&
      storeMedicalRecord.newlyPatient.birthDate &&
      storeMedicalRecord.newlyPatient.gender &&
      storeMedicalRecord.newlyPatient.religion) {
      setDisabledNext(false)
    } else {
      setDisabledNext(true)
    }
  }, [storeMedicalRecord.newlyPatient])  
  
  const onFindPatientByKeyword = (e) => {    
    setFindPatientByKeyword(e.target.value)
    if (e.target.value !== '') {
      dispatch(
        getData({
          page: currentPage + 1, // API is 1-based
          limit: rowsPerPage,
          q: e.target.value,
          facility: currentFacility?.uuid
        })
      )  
    } else {
      dispatch({
        type: 'RESET_DATA_PATIENT'       
      })
    }   
  }

  const onCreateNewPatient = (e) => {
    e.preventDefault()

    dispatch({
      type: 'SET_SELECTED_PATIENT_METHOD',
      selectPatientMethod: 'new_patient'
    })

    setShowCreateNewPatient(true)
  }

  const onGoToFindPatient =  (e) => {
    console.log('FINA PATIENT')     
    dispatch({
      type: 'RESET_DATA_PATIENT'       
    })

    setShowCreateNewPatient(false)
    setSelectedPatient(null)
    setFindPatientByKeyword('')
    setDisabledNext(true)
  }

  const onSelectPatient = (e, patient) => {
    e.preventDefault()
    setSelectedPatient(patient)  

    // load patient data and show detail
    dispatch(getDataDetailPatient({patientUUID : patient.uuid}))

    // Update data on store
    dispatch({
      type: 'UPDATE_MEDICAL_RECORD_CREATION_DATA',
      patientUUID: patient.uuid
    })

    // Move to next page
    stepper.next()

    setDisabledNext(false)
   
    dispatch({
      type: 'SET_SELECTED_PATIENT_METHOD',
      selectPatientMethod: 'select_existing_patient'
    })
  }

  // Country
  const loadCountryOptions = (inputValue, callback) => {    
    dispatch(getDataAreas({
      area_type: 'country',
      name_like: inputValue
    }))
    .then(list => {
      callback([...list])
    })
  }

  const handleInputCountry = newValue => {
    const val = newValue
    return val
  }

  const selectCountry = selectedOption => {
    if (selectedOption) {
      console.log('Selected ID:', selectedOption.value)
      console.log('Selected Name:', selectedOption.label)
      console.log('Selected Code:', selectedOption.code)      
      setSelectedCountry(selectedOption)
    } else {
      setSelectedCountry(null)
      console.log('Selection cleared')
    }
  }

  // Province
  const loadProvinceOptions = (inputValue, callback) => {    
    dispatch(getDataAreas({
      area_type: 'province',
      name_like: inputValue
    }))
    .then(list => {
      callback([...list])
    })
  }

  const handleInputProvince = newValue => {
    const val = newValue
    return val
  }

  const selectProvince = selectedOption => {
    if (selectedOption) {
      console.log('Selected ID:', selectedOption.value)
      console.log('Selected Name:', selectedOption.label)
      console.log('Selected Code:', selectedOption.code)      
      setSelectedProvince(selectedOption)
      setSelectedCity(null)   // clear city selection when province changes    
      setSelectedDistrict(null) 
      setSelectedVillage(null)
    } else {
      setSelectedProvince(null)
      setSelectedCity(null)
      setSelectedDistrict(null)
      setSelectedVillage(null)
      console.log('Selection cleared')
    }
  }

  // City
  const loadCityOptions = (inputValue, callback) => {        
    dispatch(getDataAreas({
      area_type: 'city',
      code_like: selectedProvince?.code ? `${selectedProvince.code}.` : '',
      name_like: inputValue
    }))
    .then(list => {
      callback([...list])
    })
  }  

  const handleInputCity = newValue => {
    const val = newValue
    return val
  }

  const selectCity = selectedOption => {
    if (selectedOption) {
      console.log('Selected ID:', selectedOption.value)
      console.log('Selected Name:', selectedOption.label)
      console.log('Selected Code:', selectedOption.code)      
      setSelectedCity(selectedOption)
      setSelectedDistrict(null)
      setSelectedVillage(null)
    } else {
      setSelectedCity(null)
      setSelectedDistrict(null)
      setSelectedVillage(null)
      console.log('Selection cleared')
    }
  }


  // District
  const loadDistrictOptions = (inputValue, callback) => {        
    dispatch(getDataAreas({
      area_type: 'district',
      code_like: selectedCity?.code ? `${selectedCity.code}.` : '',
      name_like: inputValue
    }))
    .then(list => {
      callback([...list])
    })
  }  

  const handleInputDistrict = newValue => {
    const val = newValue
    return val
  }

  const selectDistrict = selectedOption => {
    if (selectedOption) {
      console.log('Selected ID:', selectedOption.value)
      console.log('Selected Name:', selectedOption.label)
      console.log('Selected Code:', selectedOption.code)      
      setSelectedDistrict(selectedOption)
      setSelectedVillage(null)
    } else {
      setSelectedDistrict(null)
      setSelectedVillage(null)
      console.log('Selection cleared')
    }
  }
  
  // Village  
  const loadVillageOptions = (inputValue, callback) => {        
    dispatch(getDataAreas({
      area_type: 'village',
      code_like: selectedDistrict?.code ? `${selectedDistrict.code}.` : '',
      name_like: inputValue
    }))
    .then(list => {
      callback([...list])
    })
  }  

  const handleInputVillage = newValue => {
    const val = newValue
    return val
  }

  const selectVillage = selectedOption => {
    if (selectedOption) {
      console.log('Selected ID:', selectedOption.value)
      console.log('Selected Name:', selectedOption.label)
      console.log('Selected Code:', selectedOption.code)      
      setSelectedVillage(selectedOption)
    } else {
      setSelectedVillage(null)
      console.log('Selection cleared')
    }
  }

  const btnFindPatient = (
    <Button.Ripple color='primary' className='btn-prev' onClick={onGoToFindPatient} outline>
      <Search size={14} className='align-middle mr-sm-25 mr-0'/>
      <span className='align-middle d-sm-inline-block d-none'>Find Patient</span>
    </Button.Ripple>
  )

  const changeInputFormValue = data => {    
    console.log(data)
    dispatch({
      type: 'UPDATE_PATIENT_FORM_DATA',
      ...data    
    })
  }

  return (    
    <Fragment>  
      {
        !isShowCreateNewPatient && !selectedPatient && (
          <Card
            className='knowledge-base-bg'
            style={{
              backgroundImage: `url(${require('@src/assets/images/banner/banner.png').default})`
            }}
          >
            <CardBody className='text-center'>
              <h2 className='text-primary'>Find patient here</h2>
              <CardText className='mb-2'>
                Search by <span className='font-weight-bolder'>Name, NIK, IHS, Family Card, Passport Number or Patient Number</span>
              </CardText>
              <Form className='kb-search-input' onSubmit={e => e.preventDefault()}>
                <InputGroup className='input-group-merge'>
                  <InputGroupAddon addonType='prepend'>
                    <InputGroupText>
                      <Search size={14} />
                    </InputGroupText>
                  </InputGroupAddon>
                  <Input placeholder='Put keyword here...' onChange={onFindPatientByKeyword}/>
                </InputGroup>
              </Form>
            </CardBody>
          </Card> 
        )
      }
             
      {/* Show When initial or first see the page */}
      {
        (findPatientByKeyword === '' && !isShowCreateNewPatient && !selectedPatient) && (
          <div className='misc-inner p-2 p-sm-3'>
          <div className='w-100 text-center'>
            <h2 className='mb-1'>Jump to create New Patient </h2>
            <p className='mb-2'>
              A new patient is coming
            </p>
            <Button to='/pages/login-v2' color='success' className='btn-sm-block mb-1' onClick={onCreateNewPatient}>
              Let's just create New Patient
            </Button>          
          </div>
        </div>
        )
      }

      {/* When find and not fiend patient */}
      {
        (storePatient.allData.length <= 0 && findPatientByKeyword !== '' && !isShowCreateNewPatient) && (
          <div className='misc-inner p-2 p-sm-3'>
          <div className='w-100 text-center'>
            <h2 className='mb-1'>Cannot find patient! 😕</h2>
            <p className='mb-2'>
              Sorry we cannot find patient with keyword ...
            </p>
            <Button to='/pages/login-v2' color='success' className='btn-sm-block mb-1' onClick={onCreateNewPatient}>
              Let's just create New Patient
            </Button>          
          </div>
        </div>
        )
      }

      <Row>
        {
          !selectedPatient && storePatient.allData.length > 0 && 
          storePatient.allData.map((data, index) => (            
            <Col md='3' key={index}>
              <CardPreview
                title={data.fullName}
                subtitle={data.medicalRecordNumber}
                buttonText='Choose Patient'
                buttonIcon={Check}
                onClick={e => { onSelectPatient(e, data) }}
                isShowButton={true}
              />
            </Col>    
          ))
        }
      </Row>

      {/* For Selected Patient */}
      {
        selectedPatient && 
        <>
          <Row>
            <Col md='12' className='justify-content-end' style={{textAlign: 'right'}}>
              {btnFindPatient}
            </Col>
          </Row>
          <Row className='justify-content-center'>
            <Col md='3'>
              <CardPreview
                title={selectedPatient.fullName}
                subtitle={selectedPatient.medicalRecordNumber}
                buttonText='Selected Patient'
                buttonIcon={Check}                
              />
            </Col>
          </Row>
        </>
      }    
              
      {
        isShowCreateNewPatient && (
          <>
            <Row className='justify-content-end mb-2'>
              <Col md='12' className='justify-content-end' style={{textAlign: 'right'}}>
                {btnFindPatient}
              </Col>
            </Row>
            <Form onSubmit={e => e.preventDefault()}>           
              <Row>
                <FormGroup tag={Col} md='3'>
                  {/* TODO : check if IHS exist then give recommedation */}
                  <Label className='form-label' for={`ihs-${type}`}>
                    IHS *
                  </Label>
                  <Input type='text' name='ihs' id={`ihs-${type}`} placeholder='IHS' onChange={ e => { changeInputFormValue({ihs: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='3'>
                  {/* TODO : check if IHS exist then give recommedation */}
                  <Label className='form-label' for={`nik-${type}`}>
                    NIK *
                  </Label>
                  <Input type='text' name='nik' id={`nik-${type}`} placeholder='NIK' onChange={ e => { changeInputFormValue({nik: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='3'>
                  {/* TODO : check if IHS exist then give recommedation */}
                  <Label className='form-label' for={`passport-${type}`}>
                    Passport Number *
                  </Label>
                  <Input type='text' name='passport' id={`passport-${type}`} placeholder='Passport Number' onChange={ e => { changeInputFormValue({passport: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='3'>
                  <Label className='form-label' for={`family-card-${type}`}>
                    Family Card Number *
                  </Label>
                  <Input type='text' name='family-card' id={`family-card-${type}`} placeholder='Family Card Number' onChange={ e => { changeInputFormValue({familyCard: e.target.value}) }}/>
                </FormGroup>
              </Row>
              <hr/>
              <Row>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`fullname-${type}`}>
                    Fullname *
                  </Label>
                  <Input type='text' name='fullname' id={`fullname-${type}`} placeholder='Fullname' required onChange={ e => { changeInputFormValue({fullName: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`gelar-depan-${type}`}>
                    Gelar Depan
                  </Label>
                  <Input type='text' name='gelar-depan' id={`gelar-depan-${type}`} placeholder='Gelar Depan' onChange={ e => { changeInputFormValue({prefixName: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`gelar-belakang-${type}`}>
                    Gelar Belakang
                  </Label>
                  <Input type='text' name='gelar-belakang' id={`gelar-belakang-${type}`} placeholder='Gelar Belakang' onChange={ e => { changeInputFormValue({suffixName: e.target.value}) }}/>
                </FormGroup>
              </Row>
              <hr/>
              <Row>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`phone-number-${type}`}>
                    Phone Number
                  </Label>
                  <Input type='tel' name='phone-number' id={`phone-number-${type}`} placeholder='Phone Number' required onChange={ e => { changeInputFormValue({phoneNumber: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`home-number-${type}`}>
                    Home Number
                  </Label>
                  <Input type='tel' name='home-number' id={`home-number-${type}`} placeholder='Home Number' onChange={ e => { changeInputFormValue({homeNumber: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`email-${type}`}>
                    Email
                  </Label>
                  <Input type='email' name='email' id={`email-${type}`} placeholder='Email' onChange={ e => { changeInputFormValue({email: e.target.value}) }}/>
                </FormGroup>
              </Row>
              <hr/>
              <Row>         
                <FormGroup tag={Col} md='3'>
                  <Label className='form-label' for={`birthdate-${type}`}>
                    Birth Date *
                  </Label>
                  <Input type='date' name='birthdate' id={`birthdate-${type}`} placeholder='Birth Date' required max={new Date().toISOString().split('T')[0]} onChange={ e => { changeInputFormValue({birthDate: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='3'>
                  <Label className='form-label' for={`gender-${type}`}>
                    Gender *
                  </Label>
                  <Select
                    className='react-select'
                    classNamePrefix='select'
                    name='gender'
                    id={`gender-${type}`}
                    options={[
                      { value: 'M', label: 'Male' },
                      { value: 'F', label: 'Female' }
                    ]}
                    required
                    onChange={ e => { changeInputFormValue({gender: e.value}) }}
                  />
                </FormGroup>
                <FormGroup tag={Col} md='3'>
                  <Label className='form-label' for={`religion-${type}`}>
                    Religion *
                  </Label>
                  <Select
                    className='react-select'
                    classNamePrefix='select'
                    name='religion'
                    id={`religion-${type}`}
                    options={[
                      { value: 'KRISTEN', label: 'Kristen' },
                      { value: 'KATHOLIK', label: 'Katholik' },
                      { value: 'HINDU', label: 'Hindu' },
                      { value: 'ISLAM', label: 'Islam' },
                      { value: 'KHONGHUCU', label: 'Khonghucu' },
                      { value: 'BUDHA', label: 'Budha' },
                      { value: 'OTHER', label: 'Other' }
                    ]}
                    onChange={ e => { changeInputFormValue({religion: e.value}) }}
                    required
                  />
                </FormGroup>
                <FormGroup tag={Col} md='3'>
                  <Label className='form-label' for={`marital-status-${type}`}>
                    Marital Status *
                  </Label>
                  <Select
                    className='react-select'
                    classNamePrefix='select'
                    name='marital-status'
                    id={`marital-status-${type}`}
                    options={[
                      { value: 'A', label: 'Single' },
                      { value: 'D', label: 'Divorced' },
                      { value: 'I', label: 'Inseparable' },
                      { value: 'L', label: 'Living Together' },
                      { value: 'M', label: 'Married' },
                      { value: 'C', label: 'Civil Union' },
                      { value: 'P', label: 'Domestic Partner' },
                      { value: 'T', label: 'Unknown' },
                      { value: 'U', label: 'Unclassified' },
                      { value: 'S', label: 'Separated' },
                      { value: 'W', label: 'Widowed' }
                    ]}
                    onChange={ e => { changeInputFormValue({maritalStatus: e.value}) }}
                    required
                  />
                </FormGroup>
              </Row>
              <hr/>
              <Row>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`is-deceased-${type}`}>
                    Is Deceased
                  </Label>     
                  <br></br>       
                  <CustomInput inline type='checkbox' id='exampleCustomCheckbox2' label='Yes, Deceased' onChange={e => { setIsDeceased(e.target.checked); changeInputFormValue({isDeceased: e.target.checked}) }} />
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`deceased-date-${type}`}>
                    Deceased Date
                  </Label>
                  <Input type='datetime-local' name='deceased-date' id={`deceased-date-${type}`} placeholder='Deceased Date'  disabled={!isDeceased} onChange={ e => { changeInputFormValue({deceasedDate: e.target.value}) }}/>
                </FormGroup>
              </Row>
              <hr/>
              <Row>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`country-${type}`}>
                    Country
                  </Label>
                  <AsyncSelect
                    isClearable={true}
                    loadOptions={loadCountryOptions}
                    defaultOptions
                    name='country'
                    id={`country-${type}`}
                    onInputChange={handleInputCountry}
                    onChange={e => { selectCountry(e); changeInputFormValue({countryID: e?.value}) }}
                    required
                  />
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`province-${type}`}>
                    Province
                  </Label>
                  <AsyncSelect
                    isClearable={true}
                    loadOptions={loadProvinceOptions}
                    defaultOptions
                    name='province'
                    id={`province-${type}`}
                    onInputChange={handleInputProvince}
                    onChange={e => { selectProvince(e); changeInputFormValue({provinceID: e?.value}) }}
                    required
                  />
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`city-${type}`}>
                    City
                  </Label>
                  <AsyncSelect
                    key={selectedProvince ? selectedProvince.value : 'no-province'} // force re-render when province changes  
                    isClearable={true}
                    loadOptions={loadCityOptions}
                    defaultOptions={true} 
                    name='city'
                    id={`city-${type}`}
                    onInputChange={handleInputCity}                    
                    onChange={e => { selectCity(e); changeInputFormValue({cityID: e?.value}) }}
                    isDisabled={!selectedProvince}                    
                    required
                  />
                </FormGroup>
              </Row>
              <Row>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`district-${type}`}>
                    District
                  </Label>
                  <AsyncSelect
                    key={selectedCity ? selectedCity.value : 'no-city'} // force re-render when city changes  
                    isClearable={true}
                    loadOptions={loadDistrictOptions}
                    defaultOptions={true}                     
                    name='district'
                    id={`district-${type}`}
                    onInputChange={handleInputDistrict}                    
                    onChange={e => { selectDistrict(e); changeInputFormValue({districtID: e?.value}) }}
                    isDisabled={!selectedCity}                    
                    required
                  />
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`village-${type}`}>
                    Village
                  </Label>
                  <AsyncSelect
                    key={selectedDistrict ? selectedDistrict.value : 'no-city'} // force re-render when district changes  
                    isClearable={true}
                    loadOptions={loadVillageOptions}
                    defaultOptions
                    name='village'
                    id={`village-${type}`}
                    onInputChange={handleInputVillage}                    
                    onChange={e => { selectVillage(e); changeInputFormValue({villageID: e?.value}) }}
                    isDisabled={!selectedCity}    
                    required
                  />
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`postal-code-${type}`}>
                    Postal Code
                  </Label>
                  <Input type='text' name='postal-code' id={`postal-code-${type}`} placeholder='Postal Code' required onChange={ e => { changeInputFormValue({postalCode: e.target.value}) }}/>
                </FormGroup>
              </Row>
              <Row>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`rt-${type}`}>
                    RT
                  </Label>
                  <Input type='text' name='rt' id={`rt-${type}`} placeholder='RT' required onChange={ e => { changeInputFormValue({rt: e.target.value}) }}/>
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`rw-${type}`}>
                    RW
                  </Label>
                  <Input type='text' name='rw' id={`rw-${type}`} placeholder='RW' required onChange={ e => { changeInputFormValue({rw: e.target.value}) }}/>          
                </FormGroup>
              </Row>


              <hr/>
              <Row>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`is-multiple-birth-${type}`}>
                    Is Multiple Birth
                  </Label>     
                  <br></br>       
                  <CustomInput inline type='checkbox' id='multipleBirthCheckbox' label='Yes, Multiple Birth' onChange={e => { setMultipleBirth(e.target.checked); changeInputFormValue({isMultipleBirth: e.target.checked}) }} />
                </FormGroup>
                <FormGroup tag={Col} md='4'>
                  <Label className='form-label' for={`multiple-birth-${type}`}>
                    Multiple Birth
                  </Label>
                  <Input type='number' name='multiple-birth' id={`multiple-birth-${type}`} placeholder='Multiple Birth'  disabled={!isMultipleBirth} onChange={ e => { changeInputFormValue({isMultipleBirth: e.target.value}) }}/>
                </FormGroup>
              </Row>                      
            </Form>
          </>         
        )
      }
      
      <div className='d-flex justify-content-between mt-3'>
        <Button.Ripple color='primary' className='btn-prev' onClick={() => stepper.previous()}>
          <ArrowLeft size={14} className='align-middle mr-sm-25 mr-0'></ArrowLeft>
          <span className='align-middle d-sm-inline-block d-none'>Previous</span>
        </Button.Ripple>
        <Button.Ripple color='primary' className='btn-next' onClick={() => stepper.next()} disabled={isDisabledNext}>
          <span className='align-middle d-sm-inline-block d-none'>Next</span>
          <ArrowRight size={14} className='align-middle ml-sm-25 ml-0'></ArrowRight>
        </Button.Ripple>
      </div>
    </Fragment>    
  )
}

export default PatientInfoForm
