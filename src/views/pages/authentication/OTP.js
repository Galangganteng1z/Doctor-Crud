import { Fragment, useState, useRef, useEffect, useContext } from 'react'
import { Link, useHistory } from 'react-router-dom'
import { Check } from 'react-feather'
import { Card, CardBody, CardText, FormGroup, Input, Button } from 'reactstrap'
import '@styles/base/pages/page-auth.scss'
import { resendOtp, verifyOtp } from '@src/store/authentication/actions/index.js'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import Avatar from '@components/avatar'
import { AbilityContext } from '@src/utility/context/Can'
import { handleLogin } from '@store/actions/auth'

export const OTPForm = () => {
  const dispatch = useDispatch()
  const ability = useContext(AbilityContext)
  const storeAuthentication = useSelector(state => state.authentication)
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', ''])
  const inputRefs = useRef([])
  const history = useHistory()

  const handleChange = (e, index) => {
    const { value } = e.target
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newOtpDigits = [...otpDigits]
      newOtpDigits[index] = value
      setOtpDigits(newOtpDigits)

      if (value && index < 4 && inputRefs.current[index + 1]) {
        inputRefs.current[index + 1].focus()
      }
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1].focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('Text').trim()
    if (/^\d+$/.test(pastedData)) {
      const digits = pastedData.split('').slice(0, 5) // limit to 5 digits
      const newOtpDigits = [...otpDigits]
      digits.forEach((digit, i) => {
        newOtpDigits[i] = digit
        if (inputRefs.current[i]) {
          inputRefs.current[i].value = digit
        }
      })
      setOtpDigits(newOtpDigits)
      // Focus next empty input
      const nextIndex = digits.length < 5 ? digits.length : 4
      if (inputRefs.current[nextIndex]) {
        inputRefs.current[nextIndex].focus()
      }

      // ✅ If all digits are filled after paste
      if (digits.length === 5) {
        const otp = digits.join('')
        dispatch(verifyOtp({
          code: otp,
          token: storeAuthentication.registerData.tempToken
        }))
      }
    }
  }

  const submitOTP = () => {    
    const otp = otpDigits.join('')
    dispatch(verifyOtp({
      code: otp,
      token: storeAuthentication.registerData.tempToken
    }))
  }

  const resend = () => {
    console.log(storeAuthentication.registerData)
    toast.success(<SuccessResendToast />, { hideProgressBar: true })
    dispatch(resendOtp({token: storeAuthentication.registerData.tempToken}))
  }

  useEffect(() => {
    if (storeAuthentication.notifySuccessRegisterVerifyOTP) {
      // Assign Token
      const accessToken = storeAuthentication.userData.accessToken
      const refreshToken = storeAuthentication.userData.refreshToken        
      const dataPass = {
        id: 1,
        fullName: storeAuthentication.userData.name,
        username: storeAuthentication.userData.name,
        avatar: "/static/media/avatar-s-11.1d46cc62.jpg",
        email: storeAuthentication.userData.email,
        role: "admin",
        ability: [
            {
                action: "manage",
                subject: "all"
            }
        ],
        extras: {
            eCommerceCartItemsCount: 5
        },
        accessToken,
        refreshToken
      }
      const handleData = handleLogin(dataPass)      
      dispatch(handleData)      
      ability.update([
        {
          action: 'manage',
          subject: 'all'
        }
      ])                
      // Show toast
      toast.success(<SuccessVerifyOTP />, { hideProgressBar: true })
      dispatch({ type: 'CLEAR_REGISTER_OTP_VERIFY' })
      history.push('/')
    }
  }, [storeAuthentication.notifySuccessRegisterVerifyOTP])


  useEffect(() => {
    if (storeAuthentication.notifyFailedRegisterVerifyOTP) {
      toast.error(<FailedVerifyOTP/>, { hideProgressBar: true })
      dispatch({ type: 'CLEAR_REGISTER_OTP_VERIFY' })
    }
  }, [storeAuthentication.notifyFailedRegisterVerifyOTP])
  
  const SuccessResendToast = () => {
    return (
      <Fragment>
        <div className='toastify-header'>
          <div className='title-wrapper'>
            <Avatar size='sm' color='success' icon={<Check size={12} />} />
            <h6 className='toast-title'>OTP has been sent</h6>
          </div>
        </div>
        <div className='toastify-body'>
           We’ve send the Code to your email
        </div>
      </Fragment>
    )
  }

  const SuccessVerifyOTP = () => {
    return (
      <Fragment>
        <div className='toastify-header'>
          <div className='title-wrapper'>
            <Avatar size='sm' color='success' icon={<Check size={12} />} />
            <h6 className='toast-title'>Success Logged In</h6>
          </div>
        </div>
        <div className='toastify-body'>
          You've success Logged In, Enjoy!
        </div>
      </Fragment>
    )
  }

  const FailedVerifyOTP = () => {
    return (
      <Fragment>
        <div className='toastify-header'>
          <div className='title-wrapper'>
            <Avatar size='sm' color='danger' icon={<Check size={12} />} />
            <h6 className='toast-title'>Failed Verify OTP</h6>
          </div>
        </div>
        <div className='toastify-body'>
          Seems like your code is wrong
        </div>
      </Fragment>
    )
  }

  return <Card className='mb-0'>
    <CardBody>
      <Link className='brand-logo mb-2' to='/' onClick={e => e.preventDefault()}>              
        <h2 className='brand-text text-primary'>Clinico</h2>
      </Link>          
      <CardText className='mb-2 text-center'>Code Verification for Registration</CardText>      
      <FormGroup>            
        <div className='d-flex justify-content-between'>
            {otpDigits.map((digit, index) => (
              <Input
                key={index}
                type='text'
                id={`otp-input-${index}`}
                className='form-control text-center mx-1'
                maxLength='1'
                value={digit}
                onChange={e => handleChange(e, index)}
                onKeyDown={e => handleKeyDown(e, index)}
                onPaste={handlePaste}
                innerRef={el => (inputRefs.current[index] = el)}                                      
                style={{ width: '45px' }}
              />
            ))}
          </div>
      </FormGroup>
      
      <Button.Ripple color='primary' type='submit' block onClick={submitOTP}>
        Verify
      </Button.Ripple>     

       <p className='text-center mt-2'>
          <span className='mr-25'>Didn’t get the code in your email?</span>
          <Link onClick={resend}>
            <span>Resend</span>
          </Link>
        </p>               
    </CardBody>
  </Card>
}