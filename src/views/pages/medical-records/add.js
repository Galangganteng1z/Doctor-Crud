import Breadcrumbs from '@components/breadcrumbs'
import { useRef, useState, useEffect } from 'react'
import Wizard from './wizard'
import ReviewNewMedicalRecord from '@src/views/forms/medical-records/ReviewNewMedicalRecord'
import PatientInfoForm from '@src/views/forms/medical-records/PatientInfoForm'
import GeneralInfoForm from '@src/views/forms/medical-records/GeneralInfoForm'
import { FileText, User, MapPin, Link } from 'react-feather'
import { useSelector, useDispatch } from 'react-redux'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const Add = () => {
  const dispatch = useDispatch() 
  const [stepper, setStepper] = useState(null)
  const ref = useRef(null)
  const storeMedicalRecord = useSelector(state => state.medicalRecords)
  const MySwal = withReactContent(Swal)
  

  useEffect(() => {
    if (storeMedicalRecord.notifySuccessAdd) {
      console.log('storeMedicalRecord.notifySuccessAdd')
      console.log(storeMedicalRecord.notifySuccessAdd)    
      MySwal.fire({
        title: 'Success!',
        text: 'New Medical Record Created',
        icon: 'success',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      }).then((result) => {
        if (result.isConfirmed) {
          // Do something on OK
          window.location.href = `/medical-records/encounter/${storeMedicalRecord.newlyAddedMedicalRecord.medicalRecordEncounterUUID}/medical-record-unit/${storeMedicalRecord.newlyAddedMedicalRecord.medicalRecordEncounterUnitUUID}`
        }
      })
      dispatch({
        type: 'RESET_NOTIFY_ADD_MEDICAL_RECORD'       
      })  
      
      //  redirect to other page
          }
  }, [storeMedicalRecord.notifySuccessAdd])
  
  useEffect(() => {
    if (storeMedicalRecord.notifyFailedAdd) {
      console.log('storeMedicalRecord.notifyFailedAdd')
      console.log(storeMedicalRecord.notifyFailedAdd)    
      MySwal.fire({
        title: 'Failed!',
        text: `Failed to create new patient \n${storeMedicalRecord.failedMessage}`,
        icon: 'error',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      })
      dispatch({
        type: 'RESET_NOTIFY_ADD_MEDICAL_RECORD'       
      })
    }
  }, [storeMedicalRecord.notifyFailedAdd])  

  useEffect(() => {
    console.log(`storeMedicalRecord.medicalRecordCreationData`)
    console.log(storeMedicalRecord.medicalRecordCreationData)
  }, [storeMedicalRecord.medicalRecordCreationData]) // runs when localVar changes


  const steps = [
    {
      id: 'general-info',
      title: 'General Info',
      subtitle: 'Enter General Information',
      icon: <FileText size={18} />,
      content: <GeneralInfoForm stepper={stepper} type='wizard-modern' />
    },
    {
      id: 'patient-info',
      title: 'Patient Info',
      subtitle: 'Add Patient Info',
      icon: <User size={18} />,
      content: <PatientInfoForm stepper={stepper} type='wizard-modern' />
    },
    {
      id: 'review',
      title: 'Review',
      subtitle: 'Review Encounter Information',
      icon: <MapPin size={18} />,
      content: <ReviewNewMedicalRecord stepper={stepper} type='wizard-modern' />
    }    
  ]

  return (
    <>
    <Breadcrumbs breadCrumbTitle='Medical Record' breadCrumbParent='Medical Record' breadCrumbActive='Medical Records'/>
    <div className='horizontal-wizard'>
      <Wizard
        // type='modern-horizontal'
        ref={ref}
        steps={steps}
        options={{
          linear: false
        }}
        instance={el => setStepper(el)}
      />
    </div>
    </>
  )
}

export default Add
