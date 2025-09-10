import { Fragment, useEffect, useState } from 'react'
import { Col, FormGroup, Input, Button, Row, Form, FormFeedback } from 'reactstrap'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useSelector, useDispatch } from 'react-redux'
import { createNewFacility, getDataFacilityType } from '@src/store/facilities/actions/index.js'
import { useHistory } from 'react-router-dom' 
import Select from 'react-select'

const LayoutFacilityNew = () => {
  const dispatch = useDispatch()
  const storeFacility = useSelector(state => state.facilities)
  const history = useHistory()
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
    dispatch(createNewFacility(data))
  }

  useEffect(() => {    
    getDataFacilityType({limit: 100}).then(resp => {
      const data = resp.map(el => ({value: el.id, label: el.name}))
      setFacilityTypeOptions(data)
    })
  }, [])

  useEffect(() => {
    if (storeFacility.notifySuccessNewFacility) {      
      // ✅ navigate first
      history.push('/facility/success')

      dispatch({
        type: 'CLEAR_NEW_FACILITY'       
      })            
    }
  }, [storeFacility.notifySuccessNewFacility])

  return (
    <Fragment>
      <Row className='d-flex align-items-center justify-content-center min-vh-100'>
        <Col md='3'>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <h1 className='mb-2 text-center'>Create your Facility 🙌</h1>         
            <FormGroup>            
              <Input 
                type='text' 
                name='name' 
                id='name' 
                placeholder='Name' 
                bsSize='lg'
                innerRef={register({ required: true })}
                invalid={!!errors.name}
                />
              {errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
            </FormGroup>

            <FormGroup>            
              <Input 
                type='text' 
                name='phone' 
                id='phone' 
                placeholder='Phone' 
                bsSize='lg'
                innerRef={register({ required: true })}
                invalid={!!errors.phone}
                />
              {errors.phone && <FormFeedback>{errors.phone.message}</FormFeedback>}
            </FormGroup>

            <FormGroup>            
              <Input 
                type='email' 
                name='email' 
                id='email' 
                placeholder='Email' 
                bsSize='lg'
                innerRef={register({ required: true })}
                invalid={!!errors.email}
                />
              {errors.email && <FormFeedback>{errors.email.message}</FormFeedback>}
            </FormGroup>          
            
            <FormGroup>            
              <Input 
                type='text' 
                name='address' 
                id='address' 
                placeholder='Address' 
                bsSize='lg'
                innerRef={register({ required: true })}
                invalid={!!errors.address}
                />
              {errors.address && <FormFeedback>{errors.address.message}</FormFeedback>}
            </FormGroup>

            <FormGroup>
              <Select                    
                className='react-select'
                classNamePrefix='select'    
                value={selectedFacilityType}          
                onChange={(option) => setSelectedFacilityType(option)}
                options={facilityTypeOptions}
                isClearable={true}
                styles={{
                  control: (base) => ({
                    ...base,
                    minHeight: '45px', // increase height
                    fontSize: '1.1rem' // increase text size
                  }),
                  valueContainer: (base) => ({
                    ...base,
                    padding: '0 8px'
                  }),
                  dropdownIndicator: (base) => ({
                    ...base,
                    padding: '0 8px'
                  })
                }}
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

            <FormGroup>
              <Button.Ripple block color='primary' size='lg' type='submit'>
                Continue
              </Button.Ripple>
            </FormGroup>
          </Form>
        </Col>
      </Row>                  
    </Fragment>
  )
}

export default LayoutFacilityNew
