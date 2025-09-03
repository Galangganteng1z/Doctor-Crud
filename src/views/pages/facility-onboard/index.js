import { Fragment, useEffect } from 'react'
import { Col, FormGroup, Input, Button, Row, Form, FormFeedback } from 'reactstrap'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useSelector, useDispatch } from 'react-redux'
import { createNewFacility } from '@src/store/facilities/actions/index.js'
import { useHistory } from 'react-router-dom' 

const LayoutFacilityNew = () => {
  const dispatch = useDispatch()
  const storeFacility = useSelector(state => state.facilities)
  const history = useHistory()

  // Verify Form
  const RegisterNewFacility = yup.object().shape({
    name: yup.string().required(),
    phone: yup.string().required(),
    email: yup.string().email().required(),    
    address: yup.string().required()
  })
  const { register, errors, handleSubmit } = useForm({ mode: 'onSubmit', resolver: yupResolver(RegisterNewFacility) })

  const onSubmit = data => {
    console.log('onSubmit')
    console.log(data)
    dispatch(createNewFacility(data))
  }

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
