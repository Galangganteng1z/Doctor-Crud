import Breadcrumbs from '@components/breadcrumbs'
import { Fragment, useState, useEffect, useRef } from 'react'
import { ChevronDown, Calendar, FileText, MapPin, List, Share2, MessageSquare, PhoneCall, PenTool, ShoppingBag, Server, Check,  Plus, Flag, Phone, Home, User, ChevronRight, UserCheck, Book, Info, ArrowLeft, Save, Edit, FilePlus, File, PlusCircle } from 'react-feather'
import Timeline from '@components/timeline-history'
import { Form, Input, TabContent, TabPane, Nav, NavItem, NavLink, Label, CardImg, CardText, Row, Col, Card, CardBody, CardHeader, CardTitle, Media, Button, UncontrolledCollapse, ListGroup, ListGroupItem, Badge, FormGroup } from 'reactstrap'
import user1 from '@src/assets/images/portrait/small/avatar-s-25.jpg'
import user2 from '@src/assets/images/portrait/small/avatar-s-7.jpg'
import user3 from '@src/assets/images/portrait/small/avatar-s-10.jpg'
import Avatar from '@components/avatar'
import classnames from 'classnames'
import PatientInfo from '@src/@core/components/medical-records/PatientInfo.js'
import { useParams } from 'react-router-dom'
import { getDetailMedicalRecordUnit, getDetailMedicalRecord, createNewCPPT, updateDataCPPT, getMedicalRecordHistories, createNewTreatment, updateDataTreatment, createNewMedicine } from '@src/store/medical-records/actions/index.js'
import { getDataDetail as getDataDetailPatient } from '@src/store/patients/actions/index.js'
import { getDataDetail as getDataDetailDoctor } from '@src/store/doctors/actions/index.js'
import { getDataDetail as getDataDetailUnit } from '@src/store/units/actions/index.js'
import { useSelector, useDispatch } from 'react-redux'
import { transformPatientData } from '@src/views/forms/medical-records/utils/utils.js'
import CPPTListForm from './cppt/CPPTListForm'
import CPPTForm from './cppt/CPPTForm'
import TreatmentListForm from './treatment/TreatmentListForm'
import TreatmentForm from './treatment/TreatmentForm'
import MedicineListForm from './medicine/MedicineListForm'
import MedicineForm from './medicine/MedicineForm'
import TransferUnitForm from './transfer-unit/transferUnitForm'
import GeneralInfoMedicalRecordUnit from './general-info/generalInfo'
import FinishAction from './finish-action/finishAction'
import { formatDateTimeLocal, formatDate, formatDateReadable} from '@src/utility/date/date.js'
import { store } from '@src/redux/storeConfig/store.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import moment from 'moment'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

const Add = () => {
  // Grab params from the URL
  const dispatch = useDispatch() 
  const { mrUnitNumber, mrEncounterNumber } = useParams()
  const [activeIndex, setActiveIndex] = useState(6)  
  const [isAddCPPT, setIsAddCPPT] = useState(false)
  const [isAddTreatment, setIsAddTreatment] = useState(false)
  const [isAddMedicine, setIsAddMedicine] = useState(true)
  const [activeTab, setActiveTab] = useState('1')
  const treatmentFormRef = useRef()
  const medicineFormRef = useRef()
  const storeMedicalRecordEncounterData = useSelector(state => state.medicalRecords?.medicalRecordEncounterData)  
  const storeMedicalRecordUnitData = useSelector(state => state.medicalRecords?.medicalRecordUnitData)  
  const cpptNotifySuccessAddCPPT = useSelector(state => state.medicalRecords?.notifySuccessAddCPPT)  
  const notifySuccessAddTreatment = useSelector(state => state.medicalRecords?.notifySuccessAddTreatment)  
  const notifySuccessUpdateTreatment = useSelector(state => state.medicalRecords?.notifySuccessUpdateTreatment)  
  const notifyUpdateCPPT = useSelector(state => state.medicalRecords?.notifyUpdateCPPT)  
  const notifyFailedAddCPPT = useSelector(state => state.medicalRecords?.notifyFailedAddCPPT)  

  const notifySuccessAddMedicine = useSelector(state => state.medicalRecords?.notifySuccessAddMedicine)  

  const histories = useSelector(state => state.medicalRecords?.medicalRecordHistories)  
  const storePatient = useSelector(state => state.patients)
  const storeDoctor = useSelector(state => state.doctors)
  const storeUnit = useSelector(state => state.units)
  const storeLayout = useSelector(state => state.layout)  

  const MySwal = withReactContent(Swal)
  
  console.log('mrUnitNumber:', mrUnitNumber)
  console.log('mrEncounterNumber:', mrEncounterNumber)

  useEffect(() => {
    if (cpptNotifySuccessAddCPPT) {      
      MySwal.fire({
        title: 'Success!',
        text: 'New CPPT Record Created',
        icon: 'success',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      }).then((result) => {
        if (result.isConfirmed) {
          setIsAddCPPT(false)
        }
      })
      dispatch({
        type: 'RESET_NOTIFY_ADD_CPPT'       
      })            
    }
  }, [cpptNotifySuccessAddCPPT])

  useEffect(() => {
    if (notifySuccessAddTreatment) {      
      MySwal.fire({
        title: 'Success!',
        text: 'New Treatment Added',
        icon: 'success',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      }).then((result) => {
        if (result.isConfirmed) {
          setIsAddTreatment(false)
        }
      })
      dispatch({
        type: 'RESET_NOTIFY_ADD_TREATMENT'       
      })            
    }
  }, [notifySuccessAddTreatment])


  useEffect(() => {
    if (notifySuccessAddMedicine) {      
      MySwal.fire({
        title: 'Success!',
        text: 'New Medicine Added',
        icon: 'success',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      }).then((result) => {
        if (result.isConfirmed) {
          setIsAddMedicine(false)
        }
      })
      dispatch({
        type: 'RESET_NOTIFY_ADD_MEDICINE'       
      })            
    }
  }, [notifySuccessAddMedicine])

  useEffect(() => {
    if (notifySuccessUpdateTreatment) {      
      MySwal.fire({
        title: 'Success!',
        text: 'Treatment Updated',
        icon: 'success',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      }).then((result) => {
        if (result.isConfirmed) {
          setIsAddTreatment(false)
        }
      })
      dispatch({
        type: 'CLEAR_UPDATE_TREATMENT'       
      })            
    }
  }, [notifySuccessUpdateTreatment])

  useEffect(() => {
    if (notifyUpdateCPPT) {
      console.log('notifyUpdateCPPT')
      console.log(notifyUpdateCPPT)    
      MySwal.fire({
        title: 'Success!',
        text: 'CPPT Record Updated',
        icon: 'success',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      }).then((result) => {
        if (result.isConfirmed) {
          setIsAddCPPT(false)
        }
      })
      dispatch({
        type: 'CLEAR_NOTIFY_UPDATE_CPPT'       
      })            
    }
  }, [notifyUpdateCPPT])


  useEffect(() => {
    if (notifyFailedAddCPPT) {
      console.log('notifyFailedAddCPPT')
      console.log(notifyFailedAddCPPT)    
      MySwal.fire({
        title: 'Failed!',
        text: `Failed to create new CPPT `,
        icon: 'error',
        customClass: {
          confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false
      })
      dispatch({
        type: 'RESET_NOTIFY_ADD_CPPT'
      })
    }
  }, [notifyFailedAddCPPT])  

  useEffect(() => {  
    if (mrUnitNumber && mrEncounterNumber) {
      console.log('FETCH DETAIL DATA!')
      dispatch(getDetailMedicalRecordUnit({
        medicalRecordEncounterUUID: mrEncounterNumber,
        medicalRecordEncounterUnitUUID: mrUnitNumber
      }))

      dispatch(getDetailMedicalRecord({
        medicalRecordEncounterUUID: mrEncounterNumber
      }))

      // Load history medical records
      dispatch(getMedicalRecordHistories({ medicalRecordEncounterUUID: mrEncounterNumber }))

      console.log(`formatDateTimeLocal() : ${formatDateTimeLocal()}`)
      console.log(`formatDate(formatDateTimeLocal()) : ${formatDate(formatDateTimeLocal())}`)    
    }
  }, [mrUnitNumber, mrEncounterNumber])

  useEffect(() => {  
    if (storeMedicalRecordEncounterData) {
      console.log('FETCH PATIENT!')
      const patientUUID = storeMedicalRecordEncounterData.patientUUID
      dispatch(getDataDetailPatient({patientUUID}))

      const doctorUUID = storeMedicalRecordEncounterData.doctorUUID
      dispatch(getDataDetailDoctor({doctorUUID}))    
    }
  }, [storeMedicalRecordEncounterData])


  useEffect(() => {  
    if (storeMedicalRecordUnitData) {
      console.log('FETCH UNIT!')
      const unitUUID = storeMedicalRecordUnitData.unitUUID
      dispatch(getDataDetailUnit({unitUUID}))        
    }
  }, [storeMedicalRecordUnitData])
        
  // ** render user img
  const renderUserImg = ({content}) => {    
    const stateNum = Math.floor(Math.random() * 6),
      states = ['light-success', 'light-danger', 'light-warning', 'light-info', 'light-primary', 'light-secondary'],
      color = states[stateNum]
    return (
      <Avatar
        initials
        color={color}
        className='rounded'
        content={content}
        contentStyles={{
          borderRadius: 0,
          fontSize: 'calc(36px)',
          width: '100%',
          height: '100%'
        }}
        style={{
          height: '130px',
          width: '130px'
        }}
      />
    )
  }

  const avatarGroupIcons = [
    {
      title: 'Mostowy Vinnie',
      img: user1,
      imgHeight: 30,
      imgWidth: 30
    },
    {
      title: 'Rieske Elicia',
      img: user2,
      imgHeight: 30,
      imgWidth: 30
    },
    {
      title: 'Rossignol Julee',
      img: user3,
      imgHeight: 30,
      imgWidth: 30
    }
  ]
    

  const showTransferForm = e => {
    e.preventDefault()
    e.currentTarget.blur()

    setActiveIndex(999)
  }
  const transferUnit =  (
    storeMedicalRecordEncounterData?.finishAt ? {    
      title: `Finished`,
      color: 'success',
      meta: (
        <>   
          <Badge color='light-success' pill>{moment(storeMedicalRecordEncounterData.finishAt).fromNow()}</Badge>
        </>        
      )
    } : {    
      title: <Button size='sm' color='success'outline onClick={showTransferForm}>Transfer to New Unit</Button>,
      icon: <FilePlus size={14} />,          
      color: 'success'          
  }    
)

  const historyData = [
    ...histories.map(history => ({
      title: history.unitName,      
      content: history.clinicalImpression.length > 100 ? `${history.clinicalImpression.slice(0, 100)}...` : history.clinicalImpression,      
      url : `/medical-records/encounter/${history.medicalRecordEncounterUUID}/medical-record-unit/${history.medicalRecordEncounterUnitUUID}`,
      meta: (
        <>   
          {history.medicalRecordEncounterUnitUUID === mrUnitNumber ? <Badge color='success' pill>{moment(history.createdAt).fromNow()}</Badge> : <span>{moment(history.createdAt).fromNow()}</span>}          
        </>        
      ),      
      customContent: (
        <Media className='align-items-center'>
          { history.doctorImage !== "" ? <Avatar img={history.doctorImage} imgHeight='38' imgWidth='38' /> : <Avatar color='light-primary' className='mr-50' content='Dr'/>}    
          <Media className='ml-50' body>
            <h6 className='mb-0'>{history.doctorName}</h6>            
          </Media>
        </Media>
      )
    })),
    transferUnit
  ]

  const TimelineSideBar = () => (
    <Card>
      <CardHeader>
        <div className='d-flex align-items-center'>
          <List className='user-timeline-title-icon mr-2' />
          <CardTitle tag='h4'>History</CardTitle>
        </div>
      </CardHeader>
      <CardBody>
        <Timeline data={historyData} />
      </CardBody>
    </Card>
  )


  const MainArea = ({ openEditCPPT, openEditTreatment, openEditMedicine }) => (
    <>   
      {activeIndex === 0 && <><GeneralInfoMedicalRecord/> <GeneralInfoMedicalRecordUnit/> <FinishAction medicalRecordEncounterUUID={mrEncounterNumber} medicalRecordEncounterUnitUUID={mrUnitNumber}/></>}        
      {activeIndex === 1 && <Patient/>}      
      {activeIndex === 2 && <Doctor />}  
      {activeIndex === 3 && <Unit />}
      {activeIndex === 4 && isAddCPPT === false && <CPPTListForm medicalRecordEncounterUUID={mrEncounterNumber} medicalRecordEncounterUnitUUID={mrUnitNumber} openEditCPPT={openEditCPPT} /> }
      {activeIndex === 4 && isAddCPPT === true && <CPPTForm key="cppt-form" activeTab={activeTab} setActiveTab={setActiveTab}/>}
      {activeIndex === 5 && isAddTreatment === false && <TreatmentListForm medicalRecordEncounterUUID={mrEncounterNumber} medicalRecordEncounterUnitUUID={mrUnitNumber} openEditTreatment={openEditTreatment} /> }
      {activeIndex === 5 && isAddTreatment === true && <TreatmentForm ref={treatmentFormRef} key="treatment-form" activeTab={activeTab} setActiveTab={setActiveTab}/>}

      {activeIndex === 6 && isAddMedicine === false && <MedicineListForm medicalRecordEncounterUUID={mrEncounterNumber} medicalRecordEncounterUnitUUID={mrUnitNumber} openEditMedicine={openEditMedicine} /> }
      {activeIndex === 6 && isAddMedicine === true && <MedicineForm ref={medicineFormRef} key="medicine-form" activeTab={activeTab} setActiveTab={setActiveTab}/>}

      {activeIndex === 999 && <TransferUnitForm medicalRecordEncounterUUID={mrEncounterNumber} medicalRecordEncounterUnitUUID={mrUnitNumber}/>}
    </>
  )

  const GeneralInfoMedicalRecord = () => (    
    <Card title='Tabs with icons' className="pl-2 pr-2 pt-2 pb-1">
      <Row>
        <Col>
          <CardTitle tag='h4'>Medical Record</CardTitle>
        </Col>
      </Row>
      <Row>  
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Info size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.medicalRecordEncounterNumber}</h6>
              <small>Medical Record Number</small>
            </Media>
          </Media>           
        </Col>   
        <Col md='8'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Info size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.patientType ? storeMedicalRecordEncounterData?.patientType.charAt(0).toUpperCase() + storeMedicalRecordEncounterData?.patientType.slice(1) : ''}</h6>
              <small>Patient Type</small>
            </Media>
          </Media>           
        </Col>      
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.startAt ? new Date(storeMedicalRecordEncounterData?.startAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Start Time</small>
            </Media>
          </Media>           
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.arrivedAt ? new Date(storeMedicalRecordEncounterData?.arrivedAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Arrived Time</small>
            </Media>
          </Media>  
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.registrationAt ? new Date(storeMedicalRecordEncounterData?.registrationAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Registration Time</small>
            </Media>
          </Media>   
        </Col>      
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.inProgressAt ? new Date(storeMedicalRecordEncounterData?.inProgressAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Inprogress Time</small>
            </Media>
          </Media>           
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.endAt ? new Date(storeMedicalRecordEncounterData?.endAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>End Time</small>
            </Media>
          </Media>  
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.finishAt ? new Date(storeMedicalRecordEncounterData?.finishAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Finish Time</small>
            </Media>
          </Media>   
        </Col>
        <Col md='12'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.checkoutAt ? new Date(storeMedicalRecordEncounterData?.checkoutAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Checkout Time</small>
            </Media>
          </Media>   
        </Col>

        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Home size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.hospitalizationClass ? storeMedicalRecordEncounterData?.hospitalizationClass : '-'}</h6>
              <small>Class</small>
            </Media>
          </Media>   
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Home size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.hospitalizationAdmitSource ? storeMedicalRecordEncounterData?.hospitalizationAdmitSource : '-'}</h6>
              <small>Admit Source</small>
            </Media>
          </Media>   
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Home size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.hospitalizationDietPreference ? storeMedicalRecordEncounterData?.hospitalizationDietPreference : '-'}</h6>
              <small>Diet Preference</small>
            </Media>
          </Media>   
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Home size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.hospitalizationSpecialArrangement ? storeMedicalRecordEncounterData?.hospitalizationSpecialArrangement : '-'}</h6>
              <small>Special Arrangement</small>
            </Media>
          </Media>   
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Home size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.hospitalizationServiceClass ? storeMedicalRecordEncounterData?.hospitalizationServiceClass : '-'}</h6>
              <small>Service Class</small>
            </Media>
          </Media>   
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Home size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.hospitalizationDischargeDisposition ? storeMedicalRecordEncounterData?.hospitalizationDischargeDisposition : '-'}</h6>
              <small>Discharge Disposition</small>
            </Media>
          </Media>   
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Home size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.encounterPatientType ? storeMedicalRecordEncounterData?.encounterPatientType : '-'}</h6>
              <small>Patient Type</small>
            </Media>
          </Media>   
        </Col>
      </Row>
    </Card>
  )


  const Patient = () => (
    <Card title='Tabs with icons' className="pl-2 pr-2 pt-2 pb-1">
      <Row>
        <Col>
          <CardTitle tag='h4'>Patient</CardTitle>
        </Col>
      </Row>      
      {
        storePatient.selectedPatientData ? <PatientInfo 
          data={transformPatientData({patient: {
            patientMedicalRecordNumber: storeMedicalRecordEncounterData?.patientMedicalRecordNumber,
            ...storePatient?.selectedPatientData
          }})} 
        />  : <></>    
      }      
    </Card>
  )

  const Doctor = () => (
    <Card>
      <CardBody>
        <Row>
          <Col>
            <CardTitle tag='h4'>Doctor</CardTitle>
          </Col>
        </Row>
        <Row>
          <Col xl='3' lg='12' className='d-flex flex-column justify-content-between border-container-lg'>
            <div className='user-avatar-section'>
              <div className='d-flex justify-content-start'>
                {                  
                  !storeDoctor?.selectedDoctorData?.imageUrl ? <CardImg src={storeDoctor?.selectedDoctorData?.imageUrl} alt='User Profile Image' top /> : renderUserImg({content : storeDoctor.selectedDoctorData.name})
                }                
              </div>
            </div>           
          </Col>
          <Col xl='9' lg='12' className='mt-2 mt-xl-0'>
            <div className='user-info-wrapper'>
              <div className='d-flex flex-wrap align-items-center'>
                <div className='user-info-title'>
                  <User className='mr-1' size={14} />
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    Name
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeDoctor?.selectedDoctorData?.name}
                </CardText>
              </div>
              <div className='d-flex flex-wrap align-items-center my-50'>
                <div className='user-info-title'>
                  <Info className='mr-1' size={14} />
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    NIK
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeDoctor?.selectedDoctorData?.nik}
                </CardText>
              </div>
              <div className='d-flex flex-wrap align-items-center my-50'>
                <div className='user-info-title'>
                  <Check className='mr-1' size={14} />
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    SIP
                  </CardText>
                </div>
                <CardText className='text-capitalize mb-0'>
                  {storeDoctor?.selectedDoctorData?.sip}
                </CardText>
              </div>              
              <div className='d-flex flex-wrap align-items-center my-50'>
                <div className='user-info-title'>
                  <Home className='mr-1' size={14} />
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    Address
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeDoctor?.selectedDoctorData?.address}
                </CardText>
              </div>
              <div className='d-flex flex-wrap align-items-center'>
                <div className='user-info-title'>
                  <Phone className='mr-1' size={14} />
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    Phone
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeDoctor?.selectedDoctorData?.phone}
                </CardText>
              </div>
            </div>
          </Col>
        </Row>
      </CardBody>
    </Card>
  )

  const Unit = () => (
    <Card>
      <CardBody>
        <Row>
          <Col>
            <CardTitle tag='h4'>Unit</CardTitle>
          </Col>
        </Row>
        <Row>
          <Col xl='3' lg='12' className='d-flex flex-column justify-content-between border-container-lg'>
            <div className='user-avatar-section'>
              <div className='d-flex justify-content-start'>
                {                  
                  !storeUnit?.selectedUnitData?.imageUrl && storeUnit?.selectedUnitData?.imageUrl !== "" ? <CardImg src={storeUnit?.selectedUnitData?.imageUrl} alt='Unit Image' top /> : renderUserImg({content : storeUnit.selectedUnitData.name})
                }                
              </div>
            </div>           
          </Col>
          <Col xl='9' lg='12' className='mt-2 mt-xl-0'>
            <div className='user-info-wrapper'>
              <div className='d-flex flex-wrap align-items-center mb-50'>
                <div className='user-info-title'>                 
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    Name
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeUnit?.selectedUnitData?.name}
                </CardText>
              </div>   

              <div className='d-flex flex-wrap align-items-center mb-50'>
                <div className='user-info-title'>                 
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    Code
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeUnit?.selectedUnitData?.code}
                </CardText>
              </div>   


              <div className='d-flex flex-wrap align-items-center mb-50'>
                <div className='user-info-title'>                 
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    Phone
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeUnit?.selectedUnitData?.phone}
                </CardText>
              </div>   

              <div className='d-flex flex-wrap align-items-center mb-50'>
                <div className='user-info-title'>                 
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    Email
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeUnit?.selectedUnitData?.email}
                </CardText>
              </div>

               <div className='d-flex flex-wrap align-items-center mb-50'>
                <div className='user-info-title'>                 
                  <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                    Facility
                  </CardText>
                </div>
                <CardText className='mb-0'>
                  {storeUnit?.selectedUnitData?.facility?.name}
                </CardText>
              </div>      

            </div>
          </Col>
        </Row>
      </CardBody>
    </Card>
  )

  
  const steps = [
    {
      id: 'general-info',
      title: storeMedicalRecordEncounterData?.medicalRecordEncounterNumber,
      subtitle: 'Medical Record',
      icon :  <Info size={16} />
    },
    {
      id: 'patient-information',
      title: storeMedicalRecordEncounterData?.patientFullName,
      subtitle: 'Patient',
      icon :  <User size={16} />
    },
    {
      id: 'doctor-information',
      title: storeMedicalRecordEncounterData?.doctorName,
      subtitle: 'Doctor',
      icon :  <UserCheck size={16} />
    },
    {
      id: 'current-unit',
      title: storeMedicalRecordUnitData?.unitName,
      subtitle: 'Unit',
      icon :  <Home size={16} />
    },
    {
      id: 'cppt',
      title: 'CPPT',
      subtitle: 'Catatan Perkembangan Pasien',
      icon :  <Book size={16} />
    },
    {
      id: 'treatment',
      title: 'Treatment',
      subtitle: 'Biaya dan Tindakan',
      icon :  <File size={16} />
    },
    {
      id: 'medicine',
      title: 'Medicine',
      subtitle: 'Medicine & Medication',
      icon :  <PlusCircle size={16} />
    }   
  ]

  const SideStep = () => {
    const separator = <ChevronRight size={17} />
    return (
    <>
      <div     
      
        className={classnames('bs-stepper mb-2', {        
          vertical: true,
          'vertical wizard-modern': false,
          'wizard-modern': false
        })}
      >
        <div className='bs-stepper-header' style={{borderRight: 'none'}}>
          {
            steps.map((step, index) => {
              return (
                <Fragment key={step.id}>
                  {index !== 0 && index !== steps.length ? <div className='line'>{separator}</div> : null}
                  <div
                    className={classnames('step', {                    
                      active: index === activeIndex
                    })}
                    data-target={`#${step.id}`}
                  >
                    <button type='button' className='step-trigger' onClick={ () => setActiveIndex(index)}>
                      <span className='bs-stepper-box'>
                        {/* {step.icon ? step.icon : index + 1} */}
                        {step.icon}
                      </span>
                      <span className='bs-stepper-label'>
                        <span className='bs-stepper-title'>{step.title}</span>
                        {step.subtitle ? <span className='bs-stepper-subtitle'>{step.subtitle}</span> : null}
                      </span>
                    </button>
                  </div>
                </Fragment>
              )
            })
          }
        </div>
      </div>
    </>
    )    
  }

  const saveNewCPPT = e => {
    console.log('currentCPPT')           
    const state = store.getState()
    const currentCPPT = state.medicalRecords.currentCPPT
    const mode = state.medicalRecords.createOrUpdateModeCPPT    

    // CHECK SAVNG
    if (mode === 'CREATE') {
      console.log('Saving...', currentCPPT)
      dispatch(createNewCPPT(currentCPPT))
    } else {
      console.log('Updating...', currentCPPT)

      dispatch(updateDataCPPT({
        medicalRecordEncounterUUID: currentCPPT.medicalRecordEncounterUUID,
        medicalRecordEncounterUnitUUID: currentCPPT.medicalRecordEncounterUnitUUID,
        medicalRecordEncounterUnitCPPTUUID: currentCPPT.uuid,
        data: currentCPPT
      }))
    }
    
    setActiveTab('1')
    e.currentTarget.blur()
  }

  const openNewCPPT = e => {
    setIsAddCPPT(true)
    e.currentTarget.blur()  
    dispatch({ 
      type: 'UPDATE_MODE_CPPT_TO_CREATE'      
    })  
    dispatch({ 
      type: 'UPDATE_CPPT_DATA_FORM', 
      recordedAt: formatDate(formatDateTimeLocal()), 
      medicalRecordEncounterUUID: mrEncounterNumber,
      medicalRecordEncounterUnitUUID: mrUnitNumber,
      procedure : { startAt: formatDate(formatDateTimeLocal()), endAt: formatDate(formatDateTimeLocal()) },
      observation: { levelOfConsciousness: 'Mentally alert' }
    })    
  }

  const openEditCPPT = (medicalRecordEncounterUnitCPPTUUID) => {    
    dispatch({ 
      type: 'UPDATE_MODE_CPPT_TO_UPDATE',
      medicalRecordEncounterUnitCPPTUUID
    })  
    setIsAddCPPT(true)
  }

  const openEditTreatment = (encounterTreatmentUUID) => {    
    dispatch({ 
      type: 'UPDATE_MODE_TREATMENT_TO_UPDATE',
      encounterTreatmentUUID
    })  
    setIsAddTreatment(true)
  }

  const openEditMedicine = (encounterMedicineUUID) => {    
    dispatch({ 
      type: 'UPDATE_MODE_MEDICINE_TO_UPDATE',
      encounterMedicineUUID
    })  
    setIsAddMedicine(true)
  }


  const openNewTreatment = e => {
    setIsAddTreatment(true)
    e.currentTarget.blur()  
    dispatch({ 
      type: 'UPDATE_MODE_TREATMENT_TO_CREATE'      
    })  
    dispatch({ 
      type: 'UPDATE_TREATMENT_DATA_FORM', 
      recordedAt: formatDate(formatDateTimeLocal()), 
      medicalRecordEncounterUUID: mrEncounterNumber,
      medicalRecordEncounterUnitUUID: mrUnitNumber      
    })    
  }
  
  const openNewMedicine = e => {
    setIsAddMedicine(true)
    e.currentTarget.blur()  
    dispatch({ 
      type: 'UPDATE_MODE_MEDICINE_TO_CREATE'      
    })  
    dispatch({ 
      type: 'UPDATE_MEDICINE_DATA_FORM', 
      recordedAt: formatDate(formatDateTimeLocal()), 
      medicalRecordEncounterUUID: mrEncounterNumber,
      medicalRecordEncounterUnitUUID: mrUnitNumber      
    })    
  }

  const saveNewTreatment = e => {  
    console.log('saveNewTreatment called')
    setTimeout(() => {
      const isValidInit = treatmentFormRef.current?.validate()
      const isValid = treatmentFormRef.current?.validate()
      if (!isValid) {
        console.log('Form validation failed, not saving')
        // e.currentTarget.blur()
        return
      }

      console.log('currentTreatment')
      const state = store.getState()
      const currentTreatment = state.medicalRecords.currentTreatment
      const mode = state.medicalRecords.createOrUpdateModeTreatment    
  
      // CHECK SAVNG
      if (mode === 'CREATE') {
        console.log('Saving...', currentTreatment)
        const payload =  {
          medicalRecordEncounterUnitUUID: mrUnitNumber,
          ...currentTreatment
        }
        dispatch(createNewTreatment({ medicalRecordEncounterUUID: mrEncounterNumber, data: payload }))
      } else {
        console.log('Updating...', currentTreatment)         

        dispatch(updateDataTreatment({
          medicalRecordEncounterUUID: currentTreatment.medicalRecordEncounterUUID,          
          medicalRecordTreatmentUUID: currentTreatment.UUID,
          data: currentTreatment
        }))
      }                
      
      setActiveTab('1')
      // e.currentTarget.blur()
    }, 0)      
  }


  const saveNewMedicine = e => {  
    console.log('saveNewMedicine called')
    setTimeout(() => {
      const isValidInit = medicineFormRef.current?.validate()
      const isValid = medicineFormRef.current?.validate()
      if (!isValid) {
        console.log('Form validation failed, not saving')
        // e.currentTarget.blur()
        return
      }

      console.log('currentMedicine')
      const state = store.getState()
      const currentMedicine = state.medicalRecords.currentMedicine
      const mode = state.medicalRecords.createOrUpdateModeMedicine
  
      // CHECK SAVNG
      if (mode === 'CREATE') {
        console.log('Saving...', currentMedicine)
        const payload =  {
          medicalRecordEncounterUnitUUID: mrUnitNumber,
          medicineUUID: currentMedicine.medicineUUID,
          qty: currentMedicine.qty, 
          daySupply: currentMedicine.daySupply, 
          dosageInstruction: currentMedicine.dosageInstruction, 
          frequency: currentMedicine.frequency, 
          period: currentMedicine.period, 
          periodUnit: currentMedicine.periodUnit,
          intentID : currentMedicine.intent ? currentMedicine.intent.id : null,
          priorityID : currentMedicine.priority ? currentMedicine.priority.id : null,
          courseOfTherapyID : currentMedicine.courseOfTherapy ? currentMedicine.courseOfTherapy.id : null,
          additionalInstructionID : currentMedicine.additionalInstruction ? currentMedicine.additionalInstruction.id : null,
          siteID : currentMedicine.site ? currentMedicine.site.id : null,
          routeID : currentMedicine.route ? currentMedicine.route.id : null,
          methodID : currentMedicine.method ? currentMedicine.method.id : null,
          notes: currentMedicine.notes,
          reasons : currentMedicine.reasons ? Array.from(Object.values(currentMedicine.reasons)).map(el => ({note: el.note, id: el.reasonReference.id})) : null,
          ingredients : currentMedicine.ingredients ? Array.from(Object.values(currentMedicine.ingredients)).map(el => ({note: el.note, numeratorValue: el.numeratorValue, denominatorValue: el.denominatorValue, ingredientReferenceID: el.ingredientReference.id, numeratorReferenceID: el.numeratorReference.id, denominatorReferenceID: el.denominatorReference.id})) : null
        }

        console.log('payload', payload)
        dispatch(createNewMedicine({ medicalRecordEncounterUUID: mrEncounterNumber, data: payload }))
      } else {
        console.log('Updating...', currentMedicine)         

        // dispatch(updateDataTreatment({
        //   medicalRecordEncounterUUID: currentMedicine.medicalRecordEncounterUUID,          
        //   medicalRecordTreatmentUUID: currentMedicine.UUID,
        //   data: currentMedicine
        // }))
      }                
      
      setActiveTab('1')
      // e.currentTarget.blur()
    }, 0)      
  }

  const buttonOnBreadcumb = () => {    
    if (activeIndex === 4 && isAddCPPT === false) {
      return <Button.Ripple className='md-2' color='primary' onClick={openNewCPPT} disabled={storeMedicalRecordEncounterData?.finishAt}>
        <Plus size={15} />
        <span className='align-middle ml-50'>Add CPPT</span>
      </Button.Ripple>
    } else if (activeIndex === 4 && isAddCPPT === true) {
      return <>
        <Button.Ripple color='primary'  className="rounded-lg mr-1" onClick={ e => { setIsAddCPPT(false); e.currentTarget.blur() }} outline>
          <ArrowLeft size={15} />
          <span className='align-middle ml-50'>Back</span>
        </Button.Ripple>
        <Button.Ripple color='success'  className="rounded-lg" onClick={saveNewCPPT}>
          <Save size={15} />
          <span className='align-middle ml-50'>Save</span>
        </Button.Ripple>
      </>
    } else if (activeIndex === 5 && isAddTreatment === false) {
      return <Button.Ripple className='md-2' color='primary' onClick={openNewTreatment}>
        <Plus size={15} />
        <span className='align-middle ml-50'>Add Treatment</span>
      </Button.Ripple>
    } else if (activeIndex === 5 && isAddTreatment === true) {
      return <>
        <Button.Ripple color='primary'  className="rounded-lg mr-1" onClick={ e => { setIsAddTreatment(false); e.currentTarget.blur() }} outline>
          <ArrowLeft size={15} />
          <span className='align-middle ml-50'>Back</span>
        </Button.Ripple>
        <Button.Ripple color='success'  className="rounded-lg" onClick={saveNewTreatment}>
          <Save size={15} />
          <span className='align-middle ml-50'>Save</span>
        </Button.Ripple>
      </>
    }  else if (activeIndex === 6 && isAddMedicine === false) {
      return <Button.Ripple className='md-2' color='primary' onClick={openNewMedicine}>
        <Plus size={15} />
        <span className='align-middle ml-50'>Add Medicine</span>
      </Button.Ripple>
    } else if (activeIndex === 6 && isAddMedicine === true) {
      return <>
        <Button.Ripple color='primary'  className="rounded-lg mr-1" onClick={ e => { setIsAddMedicine(false); e.currentTarget.blur() }} outline>
          <ArrowLeft size={15} />
          <span className='align-middle ml-50'>Back</span>
        </Button.Ripple>
        <Button.Ripple color='success'  className="rounded-lg" onClick={saveNewMedicine}>
          <Save size={15} />
          <span className='align-middle ml-50'>Save</span>
        </Button.Ripple>
      </>
    }    
  }

  return (
    <>
      <Breadcrumbs breadCrumbTitle='Medical Record' breadCrumbParent='Medical Record' breadCrumbActive='Medical Record' buttonComponent={buttonOnBreadcumb()}/>  
      <Row>        
        <Col lg={storeLayout.menuCollapsed ? '3' : '3'}>
          <SideStep className='mb-2'/>          
          <TimelineSideBar/>
        </Col>
        <Col lg={storeLayout.menuCollapsed ? '9' : '9'}>
          <MainArea openEditCPPT={openEditCPPT} openEditTreatment={openEditTreatment} openEditMedicine={openEditMedicine}/>
        </Col>
      </Row>
    </>
  )
}

export default Add
