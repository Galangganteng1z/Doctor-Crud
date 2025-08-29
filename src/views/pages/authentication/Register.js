import { useEffect, useState, Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Check } from 'react-feather'
import { Card, CardBody, CardText, Form, FormGroup, Label, Input, Button, FormFeedback } from 'reactstrap'
import '@styles/base/pages/page-auth.scss'
import { OTPForm } from './OTP'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { register as registration } from '@src/store/authentication/actions/index.js'
import { useSelector, useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import Avatar from '@components/avatar'

const RegisterV1 = () => {
  const dispatch = useDispatch()
  const [isShowOTPForm, setShowOTPForm] = useState(false)
  const [isProcessing, setProcessing] = useState(false)  
  const storeAuthentication = useSelector(state => state.authentication)

  // Verify Form
  const SignupSchema = yup.object().shape({
    email: yup.string().email().required(),
    name: yup.string().min(3).required(),    
    password: yup.string().min(6).required()
  })
  const { register, errors, handleSubmit } = useForm({ mode: 'onSubmit', resolver: yupResolver(SignupSchema) })

  const onSubmit = data => {
    setProcessing(true)    
    dispatch(registration(data))
  }

  useEffect(() => {
    if (storeAuthentication.notifySuccessRegister) {
      setShowOTPForm(true)
      setProcessing(false)
      dispatch({type : 'CLEAR_REGISTER'})
    }
  }, [storeAuthentication.notifySuccessRegister])

  useEffect(() => {
    if (storeAuthentication.notifyFailedRegister) {      
      setProcessing(false)
      toast.error(<FailedToast message={storeAuthentication?.failedRegisterMessage} />, { hideProgressBar: true })
      dispatch({type : 'CLEAR_REGISTER'})
    }
  }, [storeAuthentication.notifyFailedRegister])
 
  const FailedToast = ({ message }) => {
    return (
      <Fragment>
        <div className='toastify-header'>
          <div className='title-wrapper'>
            <Avatar size='sm' color='danger' icon={<Check size={12} />} />
            <h6 className='toast-title' color='danger'>Failed</h6>
          </div>
        </div>
        <div className='toastify-body'>
          {message ? message : 'Something went wrong'}
        </div>
      </Fragment>
    )
  }

  return (
    <div className='auth-wrapper auth-v1 px-2'>
      <div className='auth-inner py-2'> 
        { isShowOTPForm ? <OTPForm /> : <Card className='mb-0'>
          <CardBody>
            <Link className='brand-logo' to='/' onClick={e => e.preventDefault()}>          
              <h2 className='brand-text text-primary ml-1'>Clinico</h2>
            </Link>        
            <CardText className='mb-2 text-center'>Make your Clinic & Hospital management easy and fun! 🚀</CardText>
          
            <Form onSubmit={handleSubmit(onSubmit)}>
              <FormGroup>
                <Label for='name'>Name</Label>
                <Input
                  defaultValue="" 
                  name="name"
                  id="name"
                  innerRef={register({ required: true })}
                  invalid={!!errors.name}
                  placeholder="Bruce Wayne"  
                  disabled={isProcessing}
                />

                {console.log(errors)}
                {errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
              </FormGroup>

              <FormGroup>
                <Label for='email'>Email</Label>
                <Input
                  defaultValue="" 
                  type="email"
                  name="email"
                  id="email"
                  innerRef={register({ required: true })}
                  invalid={!!errors.email}
                  placeholder="bruce.wayne@email.com"
                  disabled={isProcessing}
                />
                {errors.email && <FormFeedback>{errors.email.message}</FormFeedback>}
              </FormGroup>

              <FormGroup>
                <Label for='password'>Password</Label>
                <Input
                  defaultValue="" 
                  type="password"
                  name="password"
                  id="password"
                  innerRef={register}
                  invalid={!!errors.password}
                  placeholder="Password"
                  disabled={isProcessing}
                />
                {errors.password && <FormFeedback>{errors.password.message}</FormFeedback>}
              </FormGroup>

              <Button.Ripple color='primary' block type='submit' disabled={isProcessing}>
                {isProcessing ? (
                  <>
                    <span className='mr-50 spinner-border spinner-border-sm' role='status' aria-hidden='true'></span>
                    <span>Loading...</span>
                  </>
                ) : (
                  'Sign up'
                )}
              </Button.Ripple>
            </Form>

            <p className='text-center mt-2'>
              <span className='mr-25'>Already have an account?</span>
              <Link to='/pages/login-v1'>
                <span>Sign in instead</span>
              </Link>
            </p>
            <div className='divider my-2'>
              <div className='divider-text'>or</div>
            </div>
            <div className='auth-footer-btn d-flex justify-content-center'>            
              <Button.Ripple color='google' onClick={() => { window.location.href = `${process.env.REACT_APP_BE_BASE_URL}/api/v1/auth/google/login` }}>
                <Mail size={14} />
              </Button.Ripple>              
            </div>
          </CardBody>
        </Card> 
        }
      </div>
    </div>
  )
}

export default RegisterV1
