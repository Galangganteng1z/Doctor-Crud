import { Fragment, useState, useEffect, useRef } from 'react'
import { Button, Media, Label, Row, Col, Input, FormGroup, Form, Progress, CustomInput, CardText } from 'reactstrap'
import { startFileUpload, pauseFileUpload, resumeFileUpload } from '@src/store/files/actions/index.js'
import { updateProfile } from '@src/store/authentication/actions/index.js'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { ToastSuccess } from '@components/toast'
import { useAuth } from '@src/utility/context/AuthContext'
import { Moon, Sun } from 'react-feather'
import { useSkin } from '@hooks/useSkin'
// upload is handled via redux actions

const GeneralTabs = ({ data }) => {
  const dispatch = useDispatch()
  const authentication = useSelector(state => state.authentication)
  const fileStore = useSelector(state => state.files)

  const { user } = useAuth()
  const [skin, setSkin] = useSkin()

  const [avatar, setAvatar] = useState((user && user.photoProfileUrl) ?? '/static/media/avatar-s-11.1d46cc62.jpg')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('')
  const [uploading, setUploading] = useState(false)

  const [nik, setNIK] = useState('')
  const [sip, setSIP] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  useEffect(() => {
    if (authentication.notifySuccessUpdateProfile) {
      toast.success(
        <ToastSuccess
          title='Success Update Profile'
          message='You have successfully update your profile!'
        />,
        {
          autoClose: 2000,
          hideProgressBar: true,
          closeButton: false,
          position: "top-right"
        }
      )

      dispatch({ type: 'CLEAR_UPDATE_PROFILE' })
    }
  }, [authentication.notifySuccessUpdateProfile])

  useEffect(() => {
    if (data?.name) {
      setName(data.name)
      setEmail(data.email)
      setNIK(data.nik)
      setSIP(data.sip)
      setPhone(data.phone)
      setAddress(data.address)
    }
  }, [data])

  useEffect(() => {
    setProgress(typeof fileStore.fileUploadProgress === 'number' ? fileStore.fileUploadProgress : 0)
    setUploading(!!fileStore.fileUploadInProgress)
  }, [fileStore.fileUploadProgress, fileStore.fileUploadInProgress])

  const changeProfile = () => {
    let payload = { name, nik, sip, phone, address  }

    if (fileStore?.fileId) {
      payload = {
        avatarFileId: fileStore?.fileId,
        ...payload
      }
    }

    dispatch(updateProfile({ data: payload }))
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Preview avatar immediately
    const reader = new FileReader()
    reader.onload = () => setAvatar(reader.result)
    reader.readAsDataURL(file)

    // Reset local indicators before starting a new upload
    setProgress(0)
    dispatch(startFileUpload(file))
    setStatus("Upload started...")
    setUploading(true)
  }

  const pauseUpload = () => {
    dispatch(pauseFileUpload())
    setStatus("⏸️ Upload paused.")
    setUploading(false)
  }

  const resumeUpload = () => {
    dispatch(resumeFileUpload())
    setStatus("▶️ Upload resumed...")
    setUploading(true)
  }

  // ** Function to toggle Theme (Light/Dark)
  const ThemeToggler = () => {
    if (skin === 'dark') {
      return <Sun className='ficon' onClick={() => setSkin('light')} />
    } else {
      return <Moon className='ficon' onClick={() => setSkin('dark')} />
    }
  }

  return (
    <Fragment>
      <Form className='mt-2'>
        <Row>
          <Col sm='12' className="mb-2">
            <Media>
              <Media className='mr-25' left>
                <div style={{ width: 80 }}>                  
                  {avatar && avatar !== "" ? (
                    <Media
                      object
                      className='rounded mr-50'
                      src={avatar}
                      alt='avatar'
                      height='80'
                      width='80'
                    />
                  ) : (
                    <Media
                      object
                      className='rounded mr-50'
                      src={require('@src/assets/images/portrait/small/avatar-s-11.jpg').default} // Placeholder image
                      alt='placeholder avatar'
                      height='80'
                      width='80'
                    />
                  )}
                 
                  {/* Progress Bar under the avatar, same width */}
                  {(progress > 0 && progress < 100) && (
                    <Progress
                      className='mt-1'
                      value={progress}
                      style={{ height: '8px', width: '100%' }}
                    >
                      {progress}%
                    </Progress>
                  )}                  
                </div>
              </Media>             
              <Media className='mt-75 ml-1' body>
                <Button.Ripple tag={Label} className='mr-75' size='sm' color='primary'>
                  Upload
                  <Input type='file' hidden accept='image/*' onChange={handleFileSelect} />
                </Button.Ripple>               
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
                disabled
                value={email}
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

          <Col sm='6'>
            <FormGroup>
              <Label for='username'>NIK</Label>
              <Input
                type='text'
                name='nik'
                id='nik'
                placeholder='nik'
                value={nik}
                onChange={e => setNIK(e.target.value)}
              />
            </FormGroup>
          </Col>

          <Col sm='6'>
            <FormGroup>
              <Label for='username'>SIP</Label>
              <Input
                type='text'
                name='sip'
                id='sip'
                placeholder='sip'
                value={sip}
                onChange={e => setSIP(e.target.value)}
              />
            </FormGroup>
          </Col>

          <Col sm='6'>
            <FormGroup>
              <Label for='username'>Phone</Label>
              <Input
                type='text'
                name='phone'
                id='phone'
                placeholder='phone'
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </FormGroup>
          </Col>

          <Col sm='6'>
            <FormGroup>
              <Label for='username'>Address</Label>
              <Input
                type='text'
                name='address'
                id='address'
                placeholder='address'
                value={address}
                onChange={e => setAddress(e.target.value)}
              />
            </FormGroup>
          </Col>

          <Col>
            <FormGroup>               
              <Label for='username'>Theme</Label><br></br>
              <ThemeToggler/>
            </FormGroup>
          </Col>

          <Col className='mt-2' sm='12'>
            <Button.Ripple
              className='mr-1'
              color='primary'
              onClick={changeProfile}
              disabled={uploading && progress < 100} // 🚀 disable while uploading
            >
              Save changes
            </Button.Ripple>
          </Col>
        </Row>
      </Form>
    </Fragment>
  )
}

export default GeneralTabs
