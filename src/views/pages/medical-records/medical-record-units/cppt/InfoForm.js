import { useState, useEffect } from 'react'
import { Input, Label, Row, Col, FormGroup } from 'reactstrap'
import AsyncSelect from 'react-select/async'
import { getDataOnly as getDataDoctor } from '@src/store/doctors/actions/index.js'
import { formatDateTimeLocal, formatDate } from '@src/utility/date/date.js'
import { useDispatch, useSelector } from 'react-redux'
import { store } from '@src/redux/storeConfig/store.js'
import { useFacility } from '@src/utility/context/FacilityContext'

const InfoForm = () => {   
  const dispatch = useDispatch() 
  const { currentFacility } = useFacility()

  const doctorUUID = useSelector(state => state.medicalRecords?.currentCPPT?.doctorUUID)
  const doctorName = useSelector(state => state.medicalRecords?.currentCPPT?.doctorName)
  const reduxRecordedAt = useSelector(state => state.medicalRecords?.currentCPPT?.recordedAt ?? null)


  // ✅ default value set once on mount
  const [recordedAt, setRecordedAt] = useState(formatDateTimeLocal(store.getState().medicalRecords?.currentCPPT?.recordedAt || null))

  useEffect(() => {    
    if (!reduxRecordedAt) {        
        setRecordedAt(formatDateTimeLocal(Date(reduxRecordedAt))) // ✅ convert before set
    }
  }, [reduxRecordedAt])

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
    return newValue
  }

  const onChangeRecordedAt = e => {
    const val = e.target.value
    console.log(`formatDate(val) : ${formatDate(val)}`)
    setRecordedAt(val) // ✅ update local state
    dispatch({ type: 'UPDATE_CPPT_DATA_FORM', recordedAt: formatDate(val) }) // ✅ sync to redux immediately
  }

  const selectDoctor = selectedOption => {
    if (selectedOption) {
        dispatch({ type: 'UPDATE_CPPT_DATA_FORM', doctorUUID: selectedOption.value, doctorName: selectedOption.label })
    } else {      
        dispatch({ type: 'UPDATE_CPPT_DATA_FORM', doctorUUID: null, doctorName: null})
        console.log('Selection cleared')
    }
  }

  return (
    <Row>
      <Col md='6'>
        <FormGroup>            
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
            value={doctorUUID ? { value: doctorUUID, label: doctorName } : null}
          />            
        </FormGroup>                      
      </Col>
      <Col md='6'>
        <FormGroup>
          <Label className='form-label' for='recorded-at'>Recorded At</Label>
          <Input
            type='datetime-local'
            name='recordedAt'
            id='recorded-at'
            placeholder='Recorded At'
            value={recordedAt || ''} 
            onChange={onChangeRecordedAt}
          />
        </FormGroup>          
      </Col>
    </Row>
  )
}

export default InfoForm
