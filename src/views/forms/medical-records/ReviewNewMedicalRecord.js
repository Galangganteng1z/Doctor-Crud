import { Fragment, useState, useEffect } from 'react'
import { Save, ArrowLeft} from 'react-feather'
import { Row, Col, Button } from 'reactstrap'
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/base/pages/medical-records/add.scss'
import PatientInfo from '@src/@core/components/medical-records/PatientInfo.js'
import { createData as createDataMedicalRecord, createDataWithNewPatient } from '@src/store/medical-records/actions/index.js'
import { transformPatientData } from './utils/utils'
import { useSelector, useDispatch } from 'react-redux'

const PersonalInfo = ({ stepper, type }) => { 
  const dispatch = useDispatch() 
  const storePatient = useSelector(state => state.patients)
  const storeMedicalRecord = useSelector(state => state.medicalRecords)
  const [isDisabledSubmitButton, setDisabledSubmitButton] = useState(false)

  const formatDate = (value) => {
    if (!value) return null // or leave it out if backend allows
    const d = new Date(value)
    if (isNaN(d)) return null // invalid date
    return d.toISOString()
  }

  const submitDataMedicalRecord = () => {
    if (storeMedicalRecord.selectPatientMethod === 'new_patient') {
      // Create New Medical Records      
      const data = {        
        unitUUID: storeMedicalRecord.medicalRecordCreationData.unitUUID,
        doctorUUID: storeMedicalRecord.medicalRecordCreationData.doctorUUID,
        startAt: formatDate(storeMedicalRecord.medicalRecordCreationData.startAt),
        arrivedAt: formatDate(storeMedicalRecord.medicalRecordCreationData.arrivedAt),
        registrationAt: formatDate(storeMedicalRecord.medicalRecordCreationData.registrationAt),
        patient: storeMedicalRecord.newlyPatient
      }   
      setDisabledSubmitButton(true)
      dispatch(createDataWithNewPatient(data))
    } else {
      // Create New Medical Records
      const data = {
        patientUUID: storeMedicalRecord.medicalRecordCreationData.patientUUID,
        unitUUID: storeMedicalRecord.medicalRecordCreationData.unitUUID,
        doctorUUID: storeMedicalRecord.medicalRecordCreationData.doctorUUID,
        startAt: formatDate(storeMedicalRecord.medicalRecordCreationData.startAt),
        arrivedAt: formatDate(storeMedicalRecord.medicalRecordCreationData.arrivedAt),
        registrationAt: formatDate(storeMedicalRecord.medicalRecordCreationData.registrationAt)
      }   
      setDisabledSubmitButton(true)
      dispatch(createDataMedicalRecord(data))
    }  
  }

  useEffect(() => {  
    console.log('storeMedicalRecord.notifySuccessAdd')
    console.log(storeMedicalRecord.notifySuccessAdd)         
    setDisabledSubmitButton(false)    
  }, [storeMedicalRecord.notifySuccessAdd])
  
  useEffect(() => {    
    console.log('storeMedicalRecord.notifyFailedAdd')
    console.log(storeMedicalRecord.notifyFailedAdd)    
    setDisabledSubmitButton(false)    
  }, [storeMedicalRecord.notifyFailedAdd])  

  return (    
    <Fragment>  
      <Row>
        {/* <Col md='3'>
          <CardPreview
            title={storeMedicalRecord?.selectedDoctor?.name}
            subtitle={storeMedicalRecord?.selectedDoctor?.sip}
            imageUrl={storeMedicalRecord?.selectedDoctor?.imageUrl}
            buttonText='View Doctor'
          />
          <CardPreview
            title={storeMedicalRecord?.selectedUnit?.name}
            subtitle={storeMedicalRecord?.selectedUnit?.description}
            buttonText='View Unit'
          />  
        </Col>   */}
        <Col md='12'>   
          {storeMedicalRecord.selectPatientMethod === 'new_patient' && (
            <PatientInfo data={transformPatientData({patient: storeMedicalRecord?.newlyPatient, doctor: storeMedicalRecord?.selectedDoctor, unit: storeMedicalRecord?.selectedUnit})} />
          )}

          {storeMedicalRecord.selectPatientMethod === 'select_existing_patient' && (
            <PatientInfo data={transformPatientData({patient: storePatient?.selectedPatientData, doctor: storeMedicalRecord?.selectedDoctor, unit: storeMedicalRecord?.selectedUnit})} />
          )}          
        </Col>                     
      </Row>

      <div className='d-flex justify-content-between'>      
        <Button.Ripple color='primary' className='btn-prev' onClick={() => stepper.previous()}>
          <ArrowLeft size={14} className='align-middle mr-sm-25 mr-0'></ArrowLeft>
          <span className='align-middle d-sm-inline-block d-none'>Previous</span>
        </Button.Ripple>   
          <Button.Ripple color='success' className='btn-next' onClick={submitDataMedicalRecord} disabled={isDisabledSubmitButton}>
            <span className='align-middle d-sm-inline-block d-none'>Submit</span>
            <Save size={14} className='align-middle ml-sm-25 ml-0'></Save>
          </Button.Ripple>
        </div>
    </Fragment>    
  )
}

export default PersonalInfo
