import Breadcrumbs from '@components/breadcrumbs'
import { Fragment, useState } from 'react'
import { FileText, MapPin, List, Share2, MessageSquare, PhoneCall, PenTool, ShoppingBag, Server, Check,  Star, Flag, Phone, Home, User, ChevronRight, UserCheck, Book, Info } from 'react-feather'
import Timeline from '@components/timeline'
import { Row, Col, Card, CardBody, CardHeader, CardTitle, Media, Button, UncontrolledCollapse, ListGroup, ListGroupItem, Badge } from 'reactstrap'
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
import DoctorInfo from '@src/@core/components/medical-records/DoctorInfo.js'
import UnitInfo from '@src/@core/components/medical-records/UnitInfo.js'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'

const Add = () => {
  const [active, setActive] = useState('1')
  const [count, setCount] = useState(1)
  const toggle = tab => {
    if (active !== tab) {
      setActive(tab)
    }
  }
  const [activeIndex, setActiveIndex] = useState(0)

  const increaseCount = () => {
    setCount(count + 1)
  }

  const deleteForm = e => {
    e.preventDefault()
    const slideDownWrapper = e.target.closest('.react-slidedown'),
      form = e.target.closest('form')
    if (slideDownWrapper) {
      slideDownWrapper.remove()
    } else {
      form.remove()
    }
  }


  // ** render user img
  const renderUserImg = () => {    
    const stateNum = Math.floor(Math.random() * 6),
      states = ['light-success', 'light-danger', 'light-warning', 'light-info', 'light-primary', 'light-secondary'],
      color = states[stateNum]
    return (
      <Avatar
        initials
        color={color}
        className='rounded'
        content='Elanor'
        contentStyles={{
          borderRadius: 0,
          fontSize: 'calc(36px)',
          width: '100%',
          height: '100%'
        }}
        style={{
          height: '90px',
          width: '90px'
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

  const patientData = {
    data: [
      {
        heading: "Identification",
        headingIcon: Info,
        headingColor: 'green',
        data: [
          { field: "IHS", value: "eleanor.aguilar", Icon: User },
          { field: "NIK", value: "Active", Icon: Check },
          { field: "Passport Number", value: "Admin", Icon: Star },
          { field: "Family Card Number", value: "England", Icon: Flag }
        ]
      },
      {
        heading: "Contact",
        headingIcon: Info,
        headingColor: '#CCCCCC',
        data: [
          { field: "Phone Number", value: "john.doe", Icon: User },
          { field: "Home Number", value: "Inactive", Icon: Check },
          { field: "Email", value: "User", Icon: Star }
        ]
      },
      {
        heading: "Identity",
        headingIcon: Info,
        headingColor: '#CCCCCC',
        data: [
          { field: "Fullname", value: "john.doe", Icon: User },
          { field: "Gelar Depan", value: "Inactive", Icon: Check },
          { field: "Gelar Belakang", value: "User", Icon: Star },
          { field: "Birth Date", value: "User", Icon: Star },
          { field: "Gender", value: "User", Icon: Star },
          { field: "Religion", value: "User", Icon: Star },
          { field: "Marital Status", value: "User", Icon: Star }
        ]
      },
     
      {
        heading: "Address",
        headingIcon: Info,
        headingColor: '#CCCCCC',
        data: [
          { field: "Country", value: "john.doe", Icon: User },
          { field: "Province", value: "Inactive", Icon: Check },
          { field: "City", value: "User", Icon: Star },
          { field: "District", value: "USA", Icon: Flag },
          { field: "Village", value: "(555) 123-4567", Icon: Phone },
          { field: "Postal Code", value: "(555) 123-4567", Icon: Phone },
          { field: "RT", value: "(555) 123-4567", Icon: Phone },
          { field: "RW", value: "(555) 123-4567", Icon: Phone }
        ]
      },
      {
        heading: "Condition",
        headingIcon: Info,
        headingColor: '#CCCCCC',
        data: [
          { field: "Is Deceased", value: "john.doe", Icon: User },
          { field: "Deceased Date", value: "Inactive", Icon: Check },        
          { field: "Is Multiple Birth", value: "john.doe", Icon: User },
          { field: "Multiple Birth", value: "Inactive", Icon: Check }
        ]
      }
    ]
  }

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


  const MainArea = () => (
    <>     
      <CPPTArea/>
      <PatientArea/>
      <DoctorArea/>
      <UnitArea/>      
    </>
  )

  const PatientArea = () => (
    <Card title='Tabs with icons' className="pl-2 pr-2 pt-2 pb-1">
      <PatientInfo data={patientData} />
    </Card>
  )

  const DoctorArea = () => (
    <Card title='Tabs with icons' className="pl-2 pr-2 pt-2 pb-1">
      <DoctorInfo data={patientData} />
    </Card>
  )

  const UnitArea = () => (
    <Card title='Tabs with icons' className="pl-2 pr-2 pt-2 pb-1">
      <UnitInfo data={patientData} />
    </Card>
  )
  
  const CPPTArea = () => (
    <>
     
    </>
  )

  const steps = [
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

  return (
    <>
      <Breadcrumbs breadCrumbTitle='Medical Record' breadCrumbParent='Medical Record' breadCrumbActive='Medical Record'/>  
      <Row>        
        <Col lg='4'>
          <SideStep className='mb-2'/>          
          <TimelineSideBar/>
        </Col>
        <Col lg='8'>
          <MainArea/>
        </Col>
      </Row>
    </>
  )
}

export default Add
