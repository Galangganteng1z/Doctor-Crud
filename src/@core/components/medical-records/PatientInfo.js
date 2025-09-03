import { Row, Col, CardText } from 'reactstrap'
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/base/pages/medical-records/add.scss'


function PatientInfoCard({ patientData }) {
  return (
    <>
      <Row>
        {patientData?.data.map((section, sectionIndex) => {
          const HeadingIcon = section.headingIcon
          return (
            <Col md='6' key={sectionIndex}>
              <div className='user-info-wrapper mb-3'>
                <h6 className='kb-title mb-1'>
                  <HeadingIcon size={20} className='mr-50' color={section.headingColor} />
                  <span style={{ color: section.headingColor }}>{section.heading}</span>
                </h6>

                {section.data.map(({ field, value, Icon }, index) => (
                  <div
                    key={index}
                    className={`d-flex flex-wrap align-items-center ${index !== 0 ? 'my-50' : ''}`}
                  >
                    <div className='user-info-title'>
                      <Icon className='mr-1' size={14} />
                      <CardText tag='span' className='user-info-title font-weight-bold mb-0'>
                        {field}
                      </CardText>
                    </div>
                    <CardText className='mb-0'>{value}</CardText>
                  </div>
                ))}
              </div>
            </Col>
          )
        })}
      </Row>
    </>
  )
}

const PatientInfo = ({data}) => {   
  return (       
    <PatientInfoCard patientData={data} />    
  )
}

export default PatientInfo
