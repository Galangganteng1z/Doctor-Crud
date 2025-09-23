import React, { useEffect, useState, Fragment } from 'react'
import { Card, CardHeader, CardTitle, CardBody, Row, Col, Form, FormGroup, Label, Input, Button } from 'reactstrap'
import { useHistory, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Breadcrumbs from '@components/breadcrumbs'
import { toast } from 'react-toastify'
import Avatar from '@components/avatar'
import { Check, X, AlertTriangle } from 'react-feather'
import { 
  fetchTreatment, 
  createTreatment, 
  updateTreatment, 
  clearTreatmentErrors,
  clearTreatmentSuccess
} from '@src/store/treatments/actions'

// Toast Components
const SuccessToast = ({ message }) => (
  <Fragment>
    <div className='toastify-header'>
      <div className='title-wrapper'>
        <Avatar size='sm' color='success' icon={<Check size={12} />} />
        <h6 className='toast-title'>Success!</h6>
      </div>
    </div>
    <div className='toastify-body'>
      <span>{message}</span>
    </div>
  </Fragment>
)

const ErrorToast = ({ message }) => (
  <Fragment>
    <div className='toastify-header'>
      <div className='title-wrapper'>
        <Avatar size='sm' color='danger' icon={<X size={12} />} />
        <h6 className='toast-title'>Error!</h6>
      </div>
    </div>
    <div className='toastify-body'>
      <span>{message}</span>
    </div>
  </Fragment>
)

const FormTreatment = () => {
  const history = useHistory()
  const params = useParams()
  const dispatch = useDispatch()
  const isEdit = Boolean(params.id)

  // Redux state
  const { 
    currentTreatment, 
    loading, 
    errors, 
    success 
  } = useSelector(state => state.treatments)

  const [form, setForm] = useState({
    treatmentName: '',
    unitPrice: '',
    sellingPrice: '',
    notes: ''
  })

  // Load treatment data for editing and clear success states
  useEffect(() => {
    // Clear any existing success states when component mounts
    dispatch(clearTreatmentSuccess())
    
    if (isEdit && params.id) {
      dispatch(fetchTreatment(params.id))
    }
  }, [isEdit, params.id, dispatch])

  // Update form when currentTreatment changes
  useEffect(() => {
    if (currentTreatment && isEdit) {
      setForm({
        treatmentName: currentTreatment.treatmentName || currentTreatment.name || '',
        unitPrice: currentTreatment.unitPrice || currentTreatment.unit_price || '',
        sellingPrice: currentTreatment.sellingPrice || currentTreatment.selling_price || '',
        notes: currentTreatment.notes || ''
      })
    }
  }, [currentTreatment, isEdit])

  // Handle success states
  useEffect(() => {
    if (success.createTreatment) {
      toast.success(<SuccessToast message="Treatment created successfully!" />, { 
        autoClose: 3000, 
        hideProgressBar: true 
      })
      // Clear success state to prevent re-triggering
      dispatch(clearTreatmentSuccess())
      history.push('/dashboard/treatment/list')
    }
    
    if (success.updateTreatment) {
      toast.success(<SuccessToast message="Treatment updated successfully!" />, { 
        autoClose: 3000, 
        hideProgressBar: true 
      })
      // Clear success state to prevent re-triggering
      dispatch(clearTreatmentSuccess())
      history.push('/dashboard/treatment/list')
    }
  }, [success.createTreatment, success.updateTreatment, history, dispatch])

  // Handle errors
  useEffect(() => {
    if (errors.fetchTreatment) {
      toast.error(<ErrorToast message={errors.fetchTreatment} />, { 
        autoClose: 5000, 
        hideProgressBar: true 
      })
    }
    
    if (errors.createTreatment) {
      toast.error(<ErrorToast message={errors.createTreatment} />, { 
        autoClose: 5000, 
        hideProgressBar: true 
      })
    }
    
    if (errors.updateTreatment) {
      toast.error(<ErrorToast message={errors.updateTreatment} />, { 
        autoClose: 5000, 
        hideProgressBar: true 
      })
    }
  }, [errors.fetchTreatment, errors.createTreatment, errors.updateTreatment])

  const onChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const onSubmit = async e => {
    e.preventDefault()
    
    // Clear previous errors
    dispatch(clearTreatmentErrors())
    
    if (isEdit) {
      dispatch(updateTreatment(params.id, form))
    } else {
      dispatch(createTreatment(form))
    }
  }

  return (
    <>
      <Breadcrumbs breadCrumbTitle='Treatment' breadCrumbParent='Dashboard' breadCrumbActive={isEdit ? 'Edit Treatment' : 'New Treatment'} />
      <Card>
        <CardHeader>
          <CardTitle tag='h4'>{isEdit ? 'Edit Treatment' : 'Create New Treatment'}</CardTitle>
        </CardHeader>
        <CardBody>
          <Form onSubmit={onSubmit}>
            <Row>
              <Col md='6'>
                <FormGroup>
                  <Label for='treatmentName'>Treatment Name</Label>
                  <Input id='treatmentName' name='treatmentName' value={form.treatmentName} onChange={onChange} placeholder='e.g. Dressing Change' required />
                </FormGroup>
              </Col>
              <Col md='3'>
                <FormGroup>
                  <Label for='unitPrice'>Unit Price</Label>
                  <Input id='unitPrice' name='unitPrice' type='number' min='0' value={form.unitPrice} onChange={onChange} placeholder='0' />
                </FormGroup>
              </Col>
              <Col md='3'>
                <FormGroup>
                  <Label for='sellingPrice'>Selling Price</Label>
                  <Input id='sellingPrice' name='sellingPrice' type='number' min='0' value={form.sellingPrice} onChange={onChange} placeholder='0' />
                </FormGroup>
              </Col>
              <Col md='12'>
                <FormGroup>
                  <Label for='notes'>Notes</Label>
                  <Input id='notes' name='notes' type='textarea' rows='3' value={form.notes} onChange={onChange} placeholder='Optional notes' />
                </FormGroup>
              </Col>
            </Row>

            <Button 
              color='primary' 
              type='submit' 
              disabled={loading.createTreatment || loading.updateTreatment || loading.fetchTreatment}
            >
              {loading.createTreatment || loading.updateTreatment ? 'Saving...' : 'Save'}
            </Button>
            <Button type='button' color='secondary' className='ml-1' onClick={() => history.push('/dashboard/treatment/list')}>Cancel</Button>
          </Form>
        </CardBody>
      </Card>
    </>
  )
}

export default FormTreatment
 
