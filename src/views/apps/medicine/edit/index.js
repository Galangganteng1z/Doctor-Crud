// ** React Imports
import { useEffect, useState } from 'react'

// ** Third Party
import axios from 'axios'

// ** Reactstrap Imports
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Form, FormGroup, Input, Label, Row } from 'reactstrap'

const initialForm = {
  code: '',
  codeInternal: '',
  name: '',
  manufacturer: '',
  barcode: '',
  imageUrl: '',
  dosage: '',
  isActive: true,
  medicineTypeId: null,
  drugClassificationId: null,
  dosageFormId: null
}

const MedicineEdit = ({ history, match }) => {
  const { uuid } = match.params
  const [form, setForm] = useState(initialForm)
  const [types, setTypes] = useState([])
  const [classifications, setClassifications] = useState([])
  const [dosageForms, setDosageForms] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [m, t, c, d] = await Promise.all([
          axios.get(`/api/v1/medicine/detail/${uuid}`),
          axios.get('/api/v1/medicine/types'),
          axios.get('/api/v1/medicine/classifications'),
          axios.get('/api/v1/medicine/dosage-forms')
        ])
        const med = (m.data && m.data.data) || {}
        setTypes((t.data && t.data.data) || [])
        setClassifications((c.data && c.data.data) || [])
        setDosageForms((d.data && d.data.data) || [])
        setForm(prev => ({
          ...prev,
          code: med.code || '',
          codeInternal: med.codeInternal || '',
          name: med.name || '',
          manufacturer: med.manufacturer || '',
          barcode: med.barcode || '',
          imageUrl: med.imageUrl || '',
          dosage: med.dosage || '',
          isActive: med.isActive !== undefined ? med.isActive : true,
          medicineTypeId: med.medicineType && med.medicineType.id ? med.medicineType.id : null,
          drugClassificationId: med.drugClassification && med.drugClassification.id ? med.drugClassification.id : null,
          dosageFormId: med.dosageForm && med.dosageForm.id ? med.dosageForm.id : null
        }))
      } catch (e) {
        // noop
      } finally {
        setLoading(false)
      }
    }
    loadAll()
  }, [uuid])

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    const idFields = ['medicineTypeId', 'drugClassificationId', 'dosageFormId']
    if (idFields.includes(name)) {
      const casted = value === '' ? null : Number(value)
      setForm(prev => ({ ...prev, [name]: casted }))
      return
    }
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await axios.put(`/api/v1/medicine/detail/${uuid}`, form)
      history.push('/apps/medicine')
    } catch (err) {
      // noop
    } finally {
      setSubmitting(false)
    }
  }

  const selectValue = val => (val === null || val === undefined ? '' : String(val))

  if (loading) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle tag='h4'>Edit Medicine</CardTitle>
      </CardHeader>
      <CardBody>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md='6'>
              <FormGroup>
                <Label for='code'>Code</Label>
                <Input id='code' name='code' value={form.code} onChange={handleChange} required />
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='codeInternal'>Code Internal</Label>
                <Input id='codeInternal' name='codeInternal' value={form.codeInternal} onChange={handleChange} required />
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='name'>Name</Label>
                <Input id='name' name='name' value={form.name} onChange={handleChange} required />
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='manufacturer'>Manufacturer</Label>
                <Input id='manufacturer' name='manufacturer' value={form.manufacturer} onChange={handleChange} required />
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='barcode'>Barcode</Label>
                <Input id='barcode' name='barcode' value={form.barcode} onChange={handleChange} />
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='imageUrl'>Image URL</Label>
                <Input id='imageUrl' name='imageUrl' value={form.imageUrl} onChange={handleChange} />
              </FormGroup>
            </Col>
            <Col md='12'>
              <FormGroup>
                <Label for='dosage'>Dosage</Label>
                <Input id='dosage' name='dosage' value={form.dosage} onChange={handleChange} />
              </FormGroup>
            </Col>
            <Col md='4'>
              <FormGroup>
                <Label for='medicineTypeId'>Medicine Type</Label>
                <Input type='select' id='medicineTypeId' name='medicineTypeId' value={selectValue(form.medicineTypeId)} onChange={handleChange}>
                  <option value=''>- Select -</option>
                  {types.map(t => (
                    <option key={t.uuid || t.id} value={String(t.id)}>
                      {t.name}
                    </option>
                  ))}
                </Input>
              </FormGroup>
            </Col>
            <Col md='4'>
              <FormGroup>
                <Label for='drugClassificationId'>Drug Classification</Label>
                <Input type='select' id='drugClassificationId' name='drugClassificationId' value={selectValue(form.drugClassificationId)} onChange={handleChange}>
                  <option value=''>- Select -</option>
                  {classifications.map(c => (
                    <option key={c.uuid || c.id} value={String(c.id)}>
                      {c.name}
                    </option>
                  ))}
                </Input>
              </FormGroup>
            </Col>
            <Col md='4'>
              <FormGroup>
                <Label for='dosageFormId'>Dosage Form</Label>
                <Input type='select' id='dosageFormId' name='dosageFormId' value={selectValue(form.dosageFormId)} onChange={handleChange}>
                  <option value=''>- Select -</option>
                  {dosageForms.map(d => (
                    <option key={d.uuid || d.id} value={String(d.id)}>
                      {d.name}
                    </option>
                  ))}
                </Input>
              </FormGroup>
            </Col>
            <Col md='12'>
              <FormGroup check>
                <Label check>
                  <Input type='checkbox' name='isActive' checked={form.isActive} onChange={handleChange} /> Active
                </Label>
              </FormGroup>
            </Col>
          </Row>
          <div className='mt-2'>
            <Button.Ripple color='primary' type='submit' disabled={submitting} className='mr-1'>
              Save
            </Button.Ripple>
            <Button.Ripple color='secondary' type='button' outline onClick={() => history.push('/apps/medicine')}>
              Cancel
            </Button.Ripple>
          </div>
        </Form>
      </CardBody>
    </Card>
  )
}

export default MedicineEdit

