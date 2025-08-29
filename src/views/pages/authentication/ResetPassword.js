import { Link } from 'react-router-dom'
import { Check, ChevronLeft } from 'react-feather'
import InputPassword from '@components/input-password-toggle'
import { Card, CardBody, Form, FormGroup, Label, Button, FormFeedback } from 'reactstrap'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useState, useEffect, Fragment } from 'react'
import { resetPassword } from '@src/store/authentication/actions/index.js'
import { useSelector, useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import Avatar from '@components/avatar'
import '@styles/base/pages/page-auth.scss'

const ResetPasswordV1 = () => {
  const dispatch = useDispatch()
  const storeAuthentication = useSelector(state => state.authentication)
  const [isProcessing, setProcessing] = useState(false)  

   // Verify Form
   const SignupSchema = yup.object().shape({    
    newPassword: yup.string().min(6).required(),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
      .required('Confirm Password is required')
  })
  const { register, errors, handleSubmit } = useForm({ mode: 'onSubmit', resolver: yupResolver(SignupSchema) })

  const onSubmit = data => {
    setProcessing(true)          
    const resetData = {
      token: new URLSearchParams(window.location.search).get('code'),
      newPassword: data.newPassword
    } 
    console.log('resetData')
    console.log(resetData)
    dispatch(resetPassword(resetData))
  }

  useEffect(() => {
    if (storeAuthentication.notifySuccessResetPassword) {
      toast.success(<SuccessResetPassword />, { hideProgressBar: true })
      dispatch({type : 'CLEAR_RESET_PASSWORD'})
      setProcessing(false)
      setTimeout(() => {
        window.location.href = '/login'
      }, 3000)
    }
  }, [storeAuthentication.notifySuccessResetPassword])

  useEffect(() => {
    if (storeAuthentication.notifyFailedResetPassword) {
      toast.error(<FailedResetPassword />, { hideProgressBar: true })
      dispatch({type : 'CLEAR_RESET_PASSWORD'})
      setProcessing(false)
    }
  }, [storeAuthentication.notifyFailedResetPassword])

  const SuccessResetPassword = () => {
    return (
      <Fragment>
        <div className='toastify-header'>
          <div className='title-wrapper'>
            <Avatar size='sm' color='success' icon={<Check size={12} />} />
            <h6 className='toast-title'>New Password Setted!</h6>
          </div>
        </div>
        <div className='toastify-body'>
           Successfully set new password, try to login!
        </div>
      </Fragment>
    )
  }

  const FailedResetPassword = () => {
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
            <Form className='auth-reset-password-form mt-2' onSubmit={handleSubmit(onSubmit)}>
              <FormGroup>
                <Label className='form-label' for='new-password'>
                  New Password
                </Label>
                <InputPassword 
                  className='input-group-merge' 
                  id='new-password' 
                  autoFocus 
                  defaultValue="" 
                  name="newPassword"               
                  innerRef={register({ required: true })}
                  invalid={!!errors.newPassword}                
                  disabled={isProcessing}
                />                
                {errors.newPassword && <FormFeedback>{errors.newPassword.message}</FormFeedback>}
                <FormFeedback>{errors?.newPassword?.message}</FormFeedback>
              </FormGroup>
              <FormGroup>
                <Label className='form-label' for='confirm-password'>
                  Confirm Password
                </Label>
                <InputPassword 
                  className='input-group-merge'                   
                  defaultValue="" 
                  type="password"
                  name="confirmPassword"
                  id="confirmPassword"
                  innerRef={register}
                  invalid={!!errors.confirmPassword}                  
                  disabled={isProcessing}
                  />
                  {errors.confirmPassword && <FormFeedback>{errors.confirmPassword.message}</FormFeedback>}
              </FormGroup>
              <Button.Ripple color='primary' block type='submit' disabled={isProcessing}>
                {isProcessing ? (
                  <>
                    <span className='mr-50 spinner-border spinner-border-sm' role='status' aria-hidden='true'></span>
                    <span>Loading...</span>
                  </>
                ) : (
                  'Set New Password'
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

export default ResetPasswordV1
