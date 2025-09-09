import React, { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardBody, Row, Col, Form, FormGroup, Label, Input, Button } from 'reactstrap'
import { useHistory, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Breadcrumbs from '@components/breadcrumbs'
import Swal from 'sweetalert2'
import { 
  fetchTreatment, 
  createTreatment, 
  updateTreatment, 
  clearTreatmentErrors 
} from '@src/store/treatments/actions'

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

  // Load treatment data for editing
  useEffect(() => {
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
      Swal.fire({ 
        title: 'Created', 
        icon: 'success', 
        timer: 1200, 
        showConfirmButton: false 
      })
      history.push('/dashboard/treatment/list')
    }
    
    if (success.updateTreatment) {
      Swal.fire({ 
        title: 'Updated', 
        icon: 'success', 
        timer: 1200, 
        showConfirmButton: false 
      })
      history.push('/dashboard/treatment/list')
    }
  }, [success.createTreatment, success.updateTreatment, history])

  // Handle errors
  useEffect(() => {
    if (errors.fetchTreatment) {
      Swal.fire({ 
        title: 'Failed to load', 
        text: errors.fetchTreatment, 
        icon: 'error' 
      })
    }
    
    if (errors.createTreatment) {
      Swal.fire({ 
        title: 'Failed to save', 
        text: errors.createTreatment, 
        icon: 'error' 
      })
    }
    
    if (errors.updateTreatment) {
      Swal.fire({ 
        title: 'Failed to save', 
        text: errors.updateTreatment, 
        icon: 'error' 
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
 
