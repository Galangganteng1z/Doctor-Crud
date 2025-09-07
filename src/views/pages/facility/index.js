import { Fragment, useState, useEffect, memo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Breadcrumbs from '@components/breadcrumbs'
import { Row, Col, Card, Button, Input, FormGroup, Form, CardHeader, CardTitle, CardBody, FormFeedback } from 'reactstrap'
import { useHistory } from 'react-router-dom'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import Select from 'react-select'
import { getDataFacilityType, getDataDetail, updateDataFacility } from '@src/store/facilities/actions/index.js'
import { useFacility } from '@src/utility/context/FacilityContext'
import { Save } from 'react-feather'
import { toast } from 'react-toastify'
import { ToastSuccess, ToastError } from '@components/toast'

const Tables = () => {
  const dispatch = useDispatch()
  const storeFacility = useSelector(state => state.facilities)
  const history = useHistory()
  const { currentFacility } = useFacility()
  const [facilityTypeOptions, setFacilityTypeOptions] = useState([])
  const [selectedFacilityType, setSelectedFacilityType] = useState(null)

  // Verify Form
  const RegisterNewFacility = yup.object().shape({
    name: yup.string().required(),
    phone: yup.string().required(),
    email: yup.string().email().required(),    
    address: yup.string().required(),
    facilityType: yup.string().required()
  })
  const { register, errors, handleSubmit } = useForm({ mode: 'onSubmit', resolver: yupResolver(RegisterNewFacility) })

  const onSubmit = data => {
    console.log('onSubmit')
    data = {
      ...data,
      facilityType: parseInt(data.facilityType)
    }
    console.log(data)
    dispatch(updateDataFacility({facilityUUID: currentFacility?.uuid, data}))
  }

  useEffect(() => {
    if (storeFacility?.detailFacility?.facilityType?.id) {
      setSelectedFacilityType(facilityTypeOptions.find(el => el.value === storeFacility.detailFacility.facilityType.id))
    }    
  }, [storeFacility.detailFacility])

  useEffect(() => {      
    dispatch(getDataDetail({ facilityUUID: currentFacility?.uuid}))    
    getDataFacilityType({limit: 100}).then(resp => {
      const data = resp.map(el => ({value: el.id, label: el.name}))
      setFacilityTypeOptions(data)
    })
  }, [])
 
  useEffect(() => {
    if (storeFacility.notifySuccessUpdateFacility) {
      toast.success(<ToastSuccess 
        title='Success Update Facility'
        message='You have successfully update your facility!'
      />, {
        autoClose: 2000,
        hideProgressBar: true,
        closeButton: false,
        position: "top-right"
      })
    }
    if (storeFacility.notifyFailedUpdateFacility) {
      toast.success(<ToastError
        title='Failed Update Facility'
        message='Failed to update your facility!'
      />, {
        autoClose: 2000,
        hideProgressBar: true,
        closeButton: false,
        position: "top-right"
      })
    }
  }, [storeFacility.notifySuccessUpdateFacility, storeFacility.notifyFailedUpdateFacility])    
 
  return (
    <Fragment>    
      <Breadcrumbs breadCrumbTitle='Facility' breadCrumbParent='Organization' breadCrumbActive='Facility'/>
      <Card>       
        <CardHeader>
          <CardTitle tag='h4'>Setting Facility</CardTitle>
        </CardHeader>
        <CardBody>
          <Form onSubmit={handleSubmit(onSubmit)}>                   
            <Row>          
              <Col md='6'>              
                <FormGroup>            
                  <Input 
                    type='text' 
                    name='name' 
                    id='name' 
                    defaultValue={storeFacility?.detailFacility?.name}
                    placeholder='Name'               
                    innerRef={register({ required: true })}
                    invalid={!!errors.name}
                    />
                  {errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
                </FormGroup>
              </Col>
              <Col md='6'>
                <FormGroup>            
                  <Input 
                    type='text' 
                    name='phone' 
                    id='phone' 
                    defaultValue={storeFacility?.detailFacility?.phone}
                    placeholder='Phone'                 
                    innerRef={register({ required: true })}
                    invalid={!!errors.phone}
                    />
                  {errors.phone && <FormFeedback>{errors.phone.message}</FormFeedback>}
                </FormGroup>
              </Col>
              <Col md='6'>
                <FormGroup>            
                  <Input 
                    type='email' 
                    name='email' 
                    id='email' 
                    defaultValue={storeFacility?.detailFacility?.email}
                    placeholder='Email' 
                    innerRef={register({ required: true })}
                    invalid={!!errors.email}
                    />
                  {errors.email && <FormFeedback>{errors.email.message}</FormFeedback>}
                </FormGroup>          
              </Col>
              <Col md='6'>
                <FormGroup>            
                  <Input 
                    type='text' 
                    name='address' 
                    id='address' 
                    defaultValue={storeFacility?.detailFacility?.address}
                    placeholder='Address'                 
                    innerRef={register({ required: true })}
                    invalid={!!errors.address}
                    />
                  {errors.address && <FormFeedback>{errors.address.message}</FormFeedback>}
                </FormGroup>
              </Col>
              <Col md='6'>
                <FormGroup>
                  <Select                    
                    className='react-select'
                    classNamePrefix='select'    
                    value={selectedFacilityType}                       
                    onChange={(option) => setSelectedFacilityType(option)}
                    options={facilityTypeOptions}
                    isClearable={true}               
                  />
                  {errors.facilityType && (
                    <FormFeedback className="d-block">{errors.facilityType.message}</FormFeedback>
                  )}
                  {/* Hidden registered input */}
                  <input
                    type="hidden"
                    name="facilityType"
                    ref={register({ required: true })}
                    value={selectedFacilityType?.value || ''}
                  />
                </FormGroup>
              </Col>
                <Col md='12' className='d-flex justify-content-end' >
                  <FormGroup>
                    <Button.Ripple color='primary' type='submit'>
                      <Save size="14"/>
                      <span className='align-middle ml-25'>Update</span>
                    </Button.Ripple>
                  </FormGroup>                          
              </Col>            
            </Row>   
          </Form>     
        </CardBody>
      </Card>    
    </Fragment>
  )
}

export default memo(Tables)
