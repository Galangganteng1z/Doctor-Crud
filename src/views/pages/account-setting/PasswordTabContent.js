import { useEffect } from 'react'
import * as yup from 'yup'
import classnames from 'classnames'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Form, FormGroup, Row, Col, Button } from 'reactstrap'
import InputPasswordToggle from '@components/input-password-toggle'
import { updatePassword } from '@src/store/authentication/actions/index.js'
import { useSelector, useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { ToastSuccess } from '@components/toast'

const PasswordTabContent = () => {
  const dispatch = useDispatch()
  const authentication = useSelector(state => state.authentication)
    
  useEffect(() => {
    if (authentication.notifySuccessUpdatePassword) {
      toast.success(<ToastSuccess 
        title='Success Update Password'
        message='You have successfully update your password!'
      />, {
        autoClose: 2000,
        hideProgressBar: true,
        closeButton: false,
        position: "top-right"
      })

      dispatch({ type: 'CLEAR_UPDATE_PASSWORD' })
    }
  }, [authentication.notifySuccessUpdatePassword])
  
  const ResetPasswordSchema = yup.object().shape({
    oldPassword: yup.string(),
    newPassword: yup.string().min(8).required(),
    retypeNewPassword: yup
      .string()
      .required()
      .oneOf([yup.ref(`newPassword`), null], 'Passwords must match')
  })

  const { register, errors, handleSubmit, trigger } = useForm({
    resolver: yupResolver(ResetPasswordSchema)
  })

  const onSubmit = data => {
    console.log(data)
    dispatch(updatePassword({ data : {
      oldPassword: data.oldPassword,
      newPassword: data.newPassword
    }}))    
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Row>
        <Col sm='6'>
          <FormGroup>
            <InputPasswordToggle
              label='Old Password'
              htmlFor='oldPassword'
              name='oldPassword'
              innerRef={register({ required: true })}
              className={classnames('input-group-merge', {
                'is-invalid': errors['oldPassword']
              })}
            />
          </FormGroup>
        </Col>
      </Row>
      <Row>
        <Col sm='6'>
          <FormGroup>
            <InputPasswordToggle
              label='New Password'
              htmlFor='newPassword'
              name='newPassword'
              innerRef={register({ required: true })}
              className={classnames('input-group-merge', {
                'is-invalid': errors['newPassword']
              })}
            />
          </FormGroup>
        </Col>
        <Col sm='6'>
          <FormGroup>
            <InputPasswordToggle
              label='Retype New Password'
              htmlFor='retypeNewPassword'
              name='retypeNewPassword'
              innerRef={register({ required: true })}
              className={classnames('input-group-merge', {
                'is-invalid': errors['retypeNewPassword']
              })}
            />
          </FormGroup>
        </Col>
        <Col className='mt-1' sm='12'>
          <Button.Ripple type='submit' className='mr-1' color='primary'>
            Save changes
          </Button.Ripple>
          <Button.Ripple color='secondary' outline>
            Cancel
          </Button.Ripple>
        </Col>
      </Row>
    </Form>
  )
}

export default PasswordTabContent
