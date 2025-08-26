import Breadcrumbs from '@components/breadcrumbs'
import { Fragment, useState, useEffect } from 'react'
import { ChevronDown, Calendar, FileText, MapPin, List, Share2, MessageSquare, PhoneCall, PenTool, ShoppingBag, Server, Check,  Plus, Flag, Phone, Home, User, ChevronRight, UserCheck, Book, Info, ArrowLeft, Save } from 'react-feather'
import Timeline from '@components/timeline'
import { Form, Input, TabContent, TabPane, Nav, NavItem, NavLink, Label, CardImg, CardText, Row, Col, Card, CardBody, CardHeader, CardTitle, Media, Button, UncontrolledCollapse, ListGroup, ListGroupItem, Badge, FormGroup } from 'reactstrap'
import pdf from '@src/assets/images/icons/file-icons/pdf.png'
import ceo from '@src/assets/images/portrait/small/avatar-s-9.jpg'
import interview from '@src/assets/images/portrait/small/avatar-s-20.jpg'
import user1 from '@src/assets/images/portrait/small/avatar-s-25.jpg'
import user2 from '@src/assets/images/portrait/small/avatar-s-7.jpg'
import user3 from '@src/assets/images/portrait/small/avatar-s-10.jpg'
import Avatar from '@components/avatar'
import AvatarGroup from '@components/avatar-group'
import classnames from 'classnames'
import PatientInfo from '@src/@core/components/medical-records/PatientInfo.js'
import { useParams } from 'react-router-dom'
import { getDetailMedicalRecordUnit, getDetailMedicalRecord, createNewCPPT, updateDataCPPT } from '@src/store/medical-records/actions/index.js'
import { getDataDetail as getDataDetailPatient } from '@src/store/patients/actions/index.js'
import { getDataDetail as getDataDetailDoctor } from '@src/store/doctors/actions/index.js'
import { getDataDetail as getDataDetailUnit } from '@src/store/units/actions/index.js'
import { useSelector, useDispatch } from 'react-redux'
import { transformPatientData } from '@src/views/forms/medical-records/utils/utils.js'
import CPPTListForm from './cppt/CPPTListForm'
import CPPTForm from './cppt/CPPTForm'
import { formatDateTimeLocal, formatDate } from '@src/utility/date/date.js'
import { store } from '@src/redux/storeConfig/store.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

const Add = () => {
  // Grab params from the URL
  const dispatch = useDispatch() 
  const { mrUnitNumber, mrEncounterNumber } = useParams()
  const [activeIndex, setActiveIndex] = useState(0)  
  const [isAddCPPT, setIsAddCPPT] = useState(false)  
  const [picker, setPicker] = useState(new Date())
  const [activeTab, setActiveTab] = useState('1')
  const storeMedicalRecordEncounterData = useSelector(state => state.medicalRecords?.medicalRecordEncounterData)  
  const storeMedicalRecordUnitData = useSelector(state => state.medicalRecords?.medicalRecordUnitData)  
  const cpptNotifySuccessAddCPPT = useSelector(state => state.medicalRecords?.notifySuccessAddCPPT)  
  const cpptNotifyUpdateCPPT = useSelector(state => state.medicalRecords?.notifyUpdateCPPT)  
  const cpptNotifyFailedAddCPPT = useSelector(state => state.medicalRecords?.notifyFailedAddCPPT)  

  const storePatient = useSelector(state => state.patients)
  const storeDoctor = useSelector(state => state.doctors)
  const storeUnit = useSelector(state => state.units)

  const MySwal = withReactContent(Swal)
  
  console.log('mrUnitNumber:', mrUnitNumber)
  console.log('mrEncounterNumber:', mrEncounterNumber)

  useEffect(() => {
    if (cpptNotifySuccessAddCPPT) {
      console.log('cpptNotifySuccessAddCPPT')
      console.log(cpptNotifySuccessAddCPPT)    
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
    if (cpptNotifyUpdateCPPT) {
      console.log('cpptNotifyUpdateCPPT')
      console.log(cpptNotifyUpdateCPPT)    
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
  }, [cpptNotifyUpdateCPPT])


  useEffect(() => {
    if (cpptNotifyFailedAddCPPT) {
      console.log('cpptNotifyFailedAddCPPT')
      console.log(cpptNotifyFailedAddCPPT)    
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
  }, [cpptNotifyFailedAddCPPT])  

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
  
  const iconsData = [
    {
      title: '12 Invoices have been paid',
      content: 'Invoices have been paid to the company.',
      icon: <PenTool size={14} />,
      meta: '12 min ago',
      customContent: (
        <Media>
          <img className='mr-1' src={pdf} alt='pdf' height='23' />
          <Media body>invoice.pdf</Media>
        </Media>
      )
    },
    {
      title: 'Client Meeting',
      content: 'Project meeting with john @10:15am.',
      meta: '45 min ago',
      icon: <User size={14} />,
      color: 'secondary',
      customContent: (
        <Media className='align-items-center'>
          <Avatar img={ceo} imgHeight='38' imgWidth='38' />
          <Media className='ml-50' body>
            <h6 className='mb-0'>John Doe (Client)</h6>
            <span>CEO of Infibeam</span>
          </Media>
        </Media>
      )
    },
    {
      title: 'Financial Report',
      content: 'Click the button below to read financial reports',
      meta: '2 hours ago',
      icon: <FileText size={14} />,
      color: 'success',
      customContent: (
        <Fragment>
          <Button size='sm' color='primary' id='reportToggler2' outline>
            Show Report
          </Button>
          <UncontrolledCollapse toggler='#reportToggler2'>
            <ListGroup className='mt-1' flush>
              <ListGroupItem className='list-group-item d-flex justify-content-between flex-wrap'>
                <span>
                  Last Years's Profit : <span className='font-weight-bold'>$20000</span>
                </span>
                <Share2 size={17} />
              </ListGroupItem>
              <ListGroupItem className='list-group-item d-flex justify-content-between flex-wrap'>
                <span>
                  This Years's Profit : <span className='font-weight-bold'>$25000</span>
                </span>
                <Share2 size={17} />
              </ListGroupItem>
              <ListGroupItem className='list-group-item d-flex justify-content-between flex-wrap'>
                <span>
                  Last Years's Commission : <span className='font-weight-bold'>$5000</span>
                </span>
                <Share2 size={17} />
              </ListGroupItem>
              <ListGroupItem className='list-group-item d-flex justify-content-between flex-wrap'>
                <span>
                  This Years's Commission : <span className='font-weight-bold'>$7000</span>
                </span>
                <Share2 size={17} />
              </ListGroupItem>
              <ListGroupItem className='list-group-item d-flex justify-content-between flex-wrap'>
                <span>
                  This Years's Total Balance : <span className='font-weight-bold'>$70000</span>
                </span>
                <Share2 size={17} />
              </ListGroupItem>
            </ListGroup>
          </UncontrolledCollapse>
        </Fragment>
      )
    },
    {
      title: 'Interview Schedule',
      content: 'Have to interview Katy Turner for the developer job.',
      meta: '03:00 PM',
      icon: <MapPin size={14} />,
      color: 'warning',
      customContent: (
        <Fragment>
          <hr />
          <div className='d-flex justify-content-between flex-wrap'>
            <Media className='align-items-center'>
              <Avatar img={interview} className='mr-1' />
              <Media body>
                <h6 className='mb-0'>Katy Turner</h6>
                <span className='text-muted'>Javascript Developer</span>
              </Media>
            </Media>
            <div className='d-flex flex-wrap align-items-center cursor-pointer mt-sm-0 mt-50'>
              <MessageSquare className='mr-50' size={14} />
              <PhoneCall size={14} />
            </div>
          </div>
        </Fragment>
      )
    },
    {
      title: 'Online Store',
      content:
        'Develop an online store of electronic devices for the provided layout, as well as develop a mobile version of it. The must be compatible with any CMS.Develop an online store of electronic devices for the provided layout, as well as develop a mobile version of it. The must be compatible with any CMS.',
      meta: '03:00PM',
      icon: <ShoppingBag size={14} />,
      color: 'danger',
      customContent: (
        <div className='d-flex justify-content-between flex-wrap flex-sm-row flex-column'>
          <div>
            <p className='text-muted mb-50'>Developers</p>
            <div className='d-flex align-items-center'>
              <Avatar color='light-primary' className='mr-50' content='A' size='sm' />
              <Avatar color='light-success' className='mr-50' content='B' size='sm' />
              <Avatar color='light-danger' content='C' size='sm' />
            </div>
          </div>
          <div className='mt-sm-0 mt-1'>
            <p className='text-muted mb-50'>Deadline</p>
            <p className='mb-0'>20 Dec 2077</p>
          </div>
          <div className='mt-sm-0 mt-1'>
            <p className='text-muted mb-50'>Budget</p>
            <p className='mb-0'>$50000</p>
          </div>
        </div>
      )
    },
    {
      title: 'Designing UI',
      icon: <Server size={14} />,
      content:
        'Our main goal is to design a new mobile application for our client. The customer wants a clean & flat design.',
      meta: (
        <Badge color='light-primary' pill>
          Design
        </Badge>
      ),
      color: 'info',
      customContent: (
        <div>
          <span className='text-muted'>Participants</span>
          <AvatarGroup className='mt-50' data={avatarGroupIcons} />
        </div>
      )
    }
  ]  

  const TimelineSideBar = () => (
    <Card>
      <CardHeader>
        <div className='d-flex align-items-center'>
          <List className='user-timeline-title-icon mr-2' />
          <CardTitle tag='h4'>User Timeline</CardTitle>
        </div>
      </CardHeader>
      <CardBody>
        <Timeline data={iconsData} />
      </CardBody>
    </Card>
  )


  const MainArea = ({ openEditCPPT }) => (
    <>   
      {activeIndex === 0 && <><GeneralInfoMedicalRecord/> <GeneralInfoMedicalRecordUnit/> </>}        
      {activeIndex === 1 && <Patient/>}      
      {activeIndex === 2 && <Doctor />}  
      {activeIndex === 3 && <Unit />}
      {activeIndex === 4 && isAddCPPT === false && <CPPTListForm medicalRecordEncounterUUID={mrEncounterNumber} medicalRecordEncounterUnitUUID={mrUnitNumber} openEditCPPT={openEditCPPT} /> }
      {activeIndex === 4 && isAddCPPT === true && <CPPTForm key="cppt-form" activeTab={activeTab} setActiveTab={setActiveTab}/>}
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
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.startAt ? new Date(storeMedicalRecordEncounterData?.startAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Start At</small>
            </Media>
          </Media>           
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.arrivedAt ? new Date(storeMedicalRecordEncounterData?.arrivedAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Arrived At</small>
            </Media>
          </Media>  
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.registrationAt ? new Date(storeMedicalRecordEncounterData?.registrationAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Registration At</small>
            </Media>
          </Media>   
        </Col>      
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.inProgressAt ? new Date(storeMedicalRecordEncounterData?.inProgressAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Inprogress At</small>
            </Media>
          </Media>           
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.endAt ? new Date(storeMedicalRecordEncounterData?.endAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>End At</small>
            </Media>
          </Media>  
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordEncounterData?.finishAt ? new Date(storeMedicalRecordEncounterData?.finishAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Finish At</small>
            </Media>
          </Media>   
        </Col>
      </Row>
    </Card>
  )

  const GeneralInfoMedicalRecordUnit = () => (    
    <Card title='Tabs with icons' className="pl-2 pr-2 pt-2">
      <Row>
        <Col>
          <CardTitle tag='h4'>Medical Record on Unit</CardTitle>
        </Col>
      </Row>
      <Row>        
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordUnitData?.startAt ? new Date(storeMedicalRecordUnitData?.startAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Start At</small>
            </Media>
          </Media>           
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordUnitData?.arrivedAt ? new Date(storeMedicalRecordUnitData?.arrivedAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Arrived At</small>
            </Media>
          </Media>  
        </Col>
        <Col md='4'>
          <Media className='mb-1'>
            <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
            <Media body>
              <h6 className='mb-0'>{storeMedicalRecordUnitData?.registrationAt ? new Date(storeMedicalRecordUnitData?.registrationAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}</h6>
              <small>Registration At</small>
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
  )

  const Patient = () => (
    <Card title='Tabs with icons' className="pl-2 pr-2 pt-2 pb-1">
      <Row>
        <Col>
          <CardTitle tag='h4'>Patient</CardTitle>
        </Col>
      </Row>      
      {
        storePatient.selectedPatientData ? <PatientInfo data={transformPatientData({patient: storePatient?.selectedPatientData})} />  : <></>    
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
      title: 'General Info',
      subtitle: 'Information of Medical Record',
      icon :  <Info size={16} />
    },
    {
      id: 'patient-information',
      title: 'John Wick',
      subtitle: 'Patient',
      icon :  <User size={16} />
    },
    {
      id: 'doctor-information',
      title: 'Dr. Angga',
      subtitle: 'Doctor',
      icon :  <UserCheck size={16} />
    },
    {
      id: 'current-unit',
      title: 'Poli Jantung',
      subtitle: 'Unit',
      icon :  <Home size={16} />
    },
    {
      id: 'cppt',
      title: 'CPPT',
      subtitle: 'Catatan Perkembangan Pasien Terintegrasi',
      icon :  <Book size={16} />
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

  const buttonOnBreadcumb = () => {
    if (activeIndex === 4 && isAddCPPT === false) {
      return <Button.Ripple className='md-2' color='primary' onClick={openNewCPPT}>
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
    }    
  }

  return (
    <>
      <Breadcrumbs breadCrumbTitle='Medical Record' breadCrumbParent='Medical Record' breadCrumbActive='Medical Record' buttonComponent={buttonOnBreadcumb()}/>  
      <Row>        
        <Col lg='4'>
          <SideStep className='mb-2'/>          
          <TimelineSideBar/>
        </Col>
        <Col lg='8'>
          <MainArea openEditCPPT={openEditCPPT}/>
        </Col>
      </Row>
    </>
  )
}

export default Add
