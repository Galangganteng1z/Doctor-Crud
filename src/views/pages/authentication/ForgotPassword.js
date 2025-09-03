import { useEffect, useState, Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronLeft } from 'react-feather'
import { Card, CardBody, CardTitle, CardText, Form, FormGroup, Label, Input, Button } from 'reactstrap'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import '@styles/base/pages/page-auth.scss'
import { forgotPassword } from '@src/store/authentication/actions/index.js'
import { useSelector, useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import Avatar from '@components/avatar'

const ForgotPassword = () => {
  const dispatch = useDispatch()
  const [isProcessing, setProcessing] = useState(false)  
  const storeAuthentication = useSelector(state => state.authentication)

  // Verify Form
  const SignupSchema = yup.object().shape({
    email: yup.string().email().required()   
  })
  const { register, errors, handleSubmit } = useForm({ mode: 'onSubmit', resolver: yupResolver(SignupSchema) })

  const onSubmit = data => {
    setProcessing(true)
    dispatch(forgotPassword(data))
  }

  useEffect(() => {
    if (storeAuthentication.notifySuccessForgotPassword) {
      toast.success(<SuccessForgotPassword />, { hideProgressBar: true })
      setProcessing(false)
      dispatch({type : 'CLEAR_FORGOT_PASSWORD'})
    }
  }, [storeAuthentication.notifySuccessForgotPassword])

  useEffect(() => {
    if (storeAuthentication.notifyFailedForgotPassword) {
      toast.error(<FailedForgotPassword />, { hideProgressBar: true })
      setProcessing(false)
      dispatch({type : 'CLEAR_FORGOT_PASSWORD'})
    }
  }, [storeAuthentication.notifyFailedForgotPassword])

  const SuccessForgotPassword = () => {
    return (
      <Fragment>
        <div className='toastify-header'>
          <div className='title-wrapper'>
            <Avatar size='sm' color='success' icon={<Check size={12} />} />
            <h6 className='toast-title'>Check your email!</h6>
          </div>
        </div>
        <div className='toastify-body'>
           We’ve send the instruction to your email
        </div>
      </Fragment>
    )
  }

  const FailedForgotPassword = () => {
    return (
      <Fragment>
        <div className='toastify-header'>
          <div className='title-wrapper'>
            <Avatar size='sm' color='danger' icon={<Check size={12} />} />
            <h6 className='toast-title'>Ooops something went wrong</h6>
          </div>
        </div>
        <div className='toastify-body'>
          Maybe try again in a couple of minutes
        </div>
      </Fragment>
    )
  }

  return (
    <div className='auth-wrapper auth-v1 px-2'>
      <div className='auth-inner py-2'>
        <Card className='mb-0'>
          <CardBody>
            <Link className='brand-logo' to='/' onClick={e => e.preventDefault()}>            
              <h2 className='brand-text text-primary ml-1'>Clinico</h2>
            </Link>
            <CardTitle tag='h4' className='mb-1'>
              Forgot Password? 🔒
            </CardTitle>
            <CardText className='mb-2'>
              Enter your email and we'll send you instructions to reset your password
            </CardText>
            <Form className='auth-forgot-password-form mt-2' onSubmit={handleSubmit(onSubmit)}>
              <FormGroup>
                <Label className='form-label' for='login-email'>
                  Email
                </Label>
                <Input 
                  type='email'                 
                  placeholder='john@example.com' 
                  autoFocus 
                  defaultValue="" 
                  name="email"
                  id="email"
                  innerRef={register({ required: true })}
                  invalid={!!errors.email}                
                  disabled={isProcessing}
                />
              </FormGroup>
              <Button.Ripple color='primary' block type='submit' disabled={isProcessing}>
                {isProcessing ? (
                  <>
                    <span className='mr-50 spinner-border spinner-border-sm' role='status' aria-hidden='true'></span>
                    <span>Loading...</span>
                  </>
                ) : (
                  'Send reset link'
                )}
              </Button.Ripple>
            </Form>
            <p className='text-center mt-2'>
              <Link to='/pages/login-v1'>
                <ChevronLeft className='mr-25' size={14} />
                <span className='align-middle'>Back to login</span>
              </Link>
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}

export default ForgotPassword
