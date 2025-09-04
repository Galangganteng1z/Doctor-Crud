import { Fragment, useState, useEffect } from 'react'
import { Button, Media, Label, Row, Col, Input, FormGroup, Form } from 'reactstrap'
import { updateProfile } from '@src/store/authentication/actions/index.js'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { ToastSuccess } from '@components/toast'

const GeneralTabs = ({ data }) => {  
  const dispatch = useDispatch()
  const [avatar, setAvatar] = useState('/static/media/avatar-s-11.1d46cc62.jpg')
  const [name, setName] = useState('')
  const authentication = useSelector(state => state.authentication)
  
  useEffect(() => {
    if (authentication.notifySuccessUpdateProfile) {
      toast.success(<ToastSuccess 
        title='Success Update Profile'
        message='You have successfully update your profile!'
      />, {
        autoClose: 2000,
        hideProgressBar: true,
        closeButton: false,
        position: "top-right"
      })

      dispatch({ type: 'CLEAR_UPDATE_PROFILE' })
    }
  }, [authentication.notifySuccessUpdateProfile])
  
  useEffect(() => {
    if (data?.name) {
      setName(data.name)
    }
  }, [data])

  const changeProfile = () => {
    const payload = { name }    
    dispatch(updateProfile({ data: payload }))
  }

  return (
    <Fragment>      
      <Form className='mt-2'>
        <Row>
          <Col sm='12' className="mb-2">
            <Media>
              <Media className='mr-25' left>
                <Media object className='rounded mr-50' src={avatar} alt='Generic placeholder image' height='80' width='80' />
              </Media>
              <Media className='mt-75 ml-1' body>
                <Button.Ripple tag={Label} className='mr-75' size='sm' color='primary'>
                  Upload
                  <Input type='file' hidden accept='image/*' />
                </Button.Ripple>
                <Button.Ripple color='secondary' size='sm' outline>
                  Reset
                </Button.Ripple>
                <p>Allowed JPG, GIF or PNG. Max size of 800kB</p>
              </Media>
            </Media>
          </Col>
          <Col sm='6'>
            <FormGroup>
              <Label for='username'>Email</Label>
              <Input 
                type='text' 
                name='email' 
                id='email' 
                placeholder='Email'         
                disabled={true}                        
                />
            </FormGroup>
          </Col>          
          <Col sm='6'>
            <FormGroup>
              <Label for='username'>Name</Label>
              <Input 
                type='text' 
                name='name' 
                id='name' 
                placeholder='Name'  
                value={name}                
                onChange={e => setName(e.target.value)}
                />
            </FormGroup>
          </Col>                
          <Col className='mt-2' sm='12'>
            <Button.Ripple className='mr-1' color='primary' onClick={changeProfile}>
              Save changes
            </Button.Ripple>            
          </Col>
        </Row>
      </Form>
    </Fragment>
  )
}

export default GeneralTabs
