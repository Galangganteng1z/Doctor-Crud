// ** React Imports
import { Fragment, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'

// ** Reactstrap Imports
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Form, FormGroup, Input, Label, Row } from 'reactstrap'

// ** Custom Components
import Breadcrumbs from '@components/breadcrumbs'

// ** Actions
import { createDrugClassification } from '@src/store/medicine/actions'

const CreateDrugClassification = () => {
  // ** Hooks
  const dispatch = useDispatch()
  const history = useHistory()
  
  // ** State
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: ''
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  // ** Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(function(prev) {
      return Object.assign({}, prev, { [name]: value })
    })
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(function(prev) {
        return Object.assign({}, prev, { [name]: '' })
      })
    }
  }

  // ** Validate form
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.code.trim()) {
      newErrors.code = 'Code is required'
    }
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ** Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setLoading(true)
    
    try {
      const result = await dispatch(createDrugClassification(formData))
      
      if (result.success) {
        history.push('/dashboard/medicine/classifications')
      } else {
        setErrors({ submit: result.error || 'Failed to create drug classification' })
      }
    } catch (error) {
      setErrors({ submit: 'An unexpected error occurred' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Fragment>
      <Breadcrumbs
        breadCrumbTitle='Create Drug Classification'
        breadCrumbParent='Drug Classifications'
        breadCrumbActive='Create'
      />
      
      <Row>
        <Col sm='12'>
          <Card>
            <CardHeader>
              <CardTitle tag='h4'>Create New Drug Classification</CardTitle>
            </CardHeader>
            <CardBody>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md='6' sm='12'>
                    <FormGroup>
                      <Label for='code'>
                        Code <span className='text-danger'>*</span>
                      </Label>
                      <Input
                        type='text'
                        id='code'
                        name='code'
                        placeholder='Enter drug classification code'
                        value={formData.code}
                        onChange={handleChange}
                        invalid={!!errors.code}
                        disabled={loading}
                      />
                      {errors.code && (
                        <div className='invalid-feedback d-block'>{errors.code}</div>
                      )}
                    </FormGroup>
                  </Col>
                  
                  <Col md='6' sm='12'>
                    <FormGroup>
                      <Label for='name'>
                        Name <span className='text-danger'>*</span>
                      </Label>
                      <Input
                        type='text'
                        id='name'
                        name='name'
                        placeholder='Enter drug classification name'
                        value={formData.name}
                        onChange={handleChange}
                        invalid={!!errors.name}
                        disabled={loading}
                      />
                      {errors.name && (
                        <div className='invalid-feedback d-block'>{errors.name}</div>
                      )}
                    </FormGroup>
                  </Col>
                  
                  <Col sm='12'>
                    <FormGroup>
                      <Label for='description'>Description</Label>
                      <Input
                        type='textarea'
                        id='description'
                        name='description'
                        rows='3'
                        placeholder='Enter description (optional)'
                        value={formData.description}
                        onChange={handleChange}
                        disabled={loading}
                      />
                    </FormGroup>
                  </Col>
                  
                  {errors.submit && (
                    <Col sm='12'>
                      <div className='alert alert-danger'>{errors.submit}</div>
                    </Col>
                  )}
                  
                  <Col sm='12'>
                    <FormGroup className='d-flex mb-0'>
                      <Button.Ripple 
                        className='mr-1' 
                        color='primary' 
                        type='submit'
                        disabled={loading}
                      >
                        {loading ? 'Creating...' : 'Create'}
                      </Button.Ripple>
                      <Button.Ripple 
                        outline 
                        color='secondary' 
                        type='button'
                        onClick={function() { history.push('/dashboard/medicine/classifications') }}
                        disabled={loading}
                      >
                        Cancel
                      </Button.Ripple>
                    </FormGroup>
                  </Col>
                </Row>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Fragment>
  )
}

export default CreateDrugClassification
