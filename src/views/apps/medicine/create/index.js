// ** React Imports
import { useEffect, useState } from 'react'

// ** Third Party
import axios from 'axios'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

// ** Reactstrap Imports
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Form, FormGroup, Input, Label, Row, FormFeedback } from 'reactstrap'
import Select from 'react-select'
import '@styles/react/libs/react-select/_react-select.scss'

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

const schema = yup.object().shape({
  code: yup.string().required('Code is required'),
  codeInternal: yup.string().required('Code Internal is required'),
  name: yup.string().min(3, 'Min 3 characters').required('Name is required'),
  manufacturer: yup.string().required('Manufacturer is required'),
  barcode: yup.string().nullable(),
  imageUrl: yup.string().url('Invalid URL').nullable().transform(v => (v === '' ? null : v)),
  dosage: yup.string().nullable(),
  isActive: yup.boolean().required(),
  medicineTypeId: yup.number().nullable().transform(v => (isNaN(v) ? null : v)),
  drugClassificationId: yup.number().nullable().transform(v => (isNaN(v) ? null : v)),
  dosageFormId: yup.number().nullable().transform(v => (isNaN(v) ? null : v))
})

const MedicineCreate = ({ history }) => {
  const [types, setTypes] = useState([])
  const [classifications, setClassifications] = useState([])
  const [dosageForms, setDosageForms] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [selectedType, setSelectedType] = useState(null)
  const [selectedClassification, setSelectedClassification] = useState(null)
  const [selectedDosageForm, setSelectedDosageForm] = useState(null)

  const { register, handleSubmit, errors, setValue, watch } = useForm({
    mode: 'onChange',
    resolver: yupResolver(schema),
    defaultValues: initialForm
  })

  useEffect(() => {
    function loadRefs () {
      Promise.all([
        axios.get(`${process.env.REACT_APP_BASENAME}/api/v1/medicine/types`),
        axios.get(`${process.env.REACT_APP_BASENAME}/api/v1/medicine/classifications`),
        axios.get(`${process.env.REACT_APP_BASENAME}/api/v1/medicine/dosage-forms`)
      ])
        .then(([t, c, d]) => {
          setTypes((t.data && t.data.data) || [])
          setClassifications((c.data && c.data.data) || [])
          setDosageForms((d.data && d.data.data) || [])
        })
        .catch(() => {
          setTypes([])
          setClassifications([])
          setDosageForms([])
        })
    }
    loadRefs()
  }, [])

  function onSubmit (values) {
    setSubmitting(true)
    const payload = {}
    payload.code = values.code
    payload.codeInternal = values.codeInternal
    payload.name = values.name
    payload.manufacturer = values.manufacturer
    payload.barcode = values.barcode
    payload.imageUrl = values.imageUrl
    payload.dosage = values.dosage
    payload.isActive = !!values.isActive
    payload.medicineTypeId = values.medicineTypeId === null || values.medicineTypeId === '' ? null : Number(values.medicineTypeId)
    payload.drugClassificationId = values.drugClassificationId === null || values.drugClassificationId === '' ? null : Number(values.drugClassificationId)
    payload.dosageFormId = values.dosageFormId === null || values.dosageFormId === '' ? null : Number(values.dosageFormId)
    axios
      .post('/api/v1/medicine/', payload)
      .then(() => {
        history.push('/dashboard/medicine')
      })
      .catch(() => {})
      .finally(() => setSubmitting(false))
  }

  const selectValue = val => (val === null || val === undefined ? '' : String(val))

  return (
    <Card>
      <CardHeader>
        <CardTitle tag='h4'>Create Medicine</CardTitle>
      </CardHeader>
      <CardBody>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            <Col md='6'>
              <FormGroup>
                <Label for='code'>Code</Label>
                <Input id='code' name='code' innerRef={register} invalid={!!errors.code} placeholder='Code' />
                {errors.code && <FormFeedback>{errors.code.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='codeInternal'>Code Internal</Label>
                <Input id='codeInternal' name='codeInternal' innerRef={register} invalid={!!errors.codeInternal} placeholder='Internal Code' />
                {errors.codeInternal && <FormFeedback>{errors.codeInternal.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='name'>Name</Label>
                <Input id='name' name='name' innerRef={register} invalid={!!errors.name} placeholder='Name' />
                {errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='manufacturer'>Manufacturer</Label>
                <Input id='manufacturer' name='manufacturer' innerRef={register} invalid={!!errors.manufacturer} placeholder='Manufacturer' />
                {errors.manufacturer && <FormFeedback>{errors.manufacturer.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='barcode'>Barcode</Label>
                <Input id='barcode' name='barcode' innerRef={register} invalid={!!errors.barcode} />
                {errors.barcode && <FormFeedback>{errors.barcode.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label for='imageUrl'>Image URL</Label>
                <Input id='imageUrl' name='imageUrl' innerRef={register} invalid={!!errors.imageUrl} placeholder='https://...'/>
                {errors.imageUrl && <FormFeedback>{errors.imageUrl.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='12'>
              <FormGroup>
                <Label for='dosage'>Dosage</Label>
                <Input id='dosage' name='dosage' innerRef={register} invalid={!!errors.dosage} />
                {errors.dosage && <FormFeedback>{errors.dosage.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='4'>
              <FormGroup>
                <Label for='medicineTypeId'>Medicine Type</Label>
                <Select
                  inputId='medicineTypeId'
                  className='react-select'
                  classNamePrefix='select'
                  isClearable
                  options={types.map(t => ({ value: t.id, label: t.name }))}
                  value={selectedType}
                  onChange={opt => {
                    setSelectedType(opt)
                    setValue('medicineTypeId', opt ? opt.value : null)
                  }}
                />
                {errors.medicineTypeId && <FormFeedback>{errors.medicineTypeId.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='4'>
              <FormGroup>
                <Label for='drugClassificationId'>Drug Classification</Label>
                <Select
                  inputId='drugClassificationId'
                  className='react-select'
                  classNamePrefix='select'
                  isClearable
                  options={classifications.map(c => ({ value: c.id, label: c.name }))}
                  value={selectedClassification}
                  onChange={opt => {
                    setSelectedClassification(opt)
                    setValue('drugClassificationId', opt ? opt.value : null)
                  }}
                />
                {errors.drugClassificationId && <FormFeedback>{errors.drugClassificationId.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='4'>
              <FormGroup>
                <Label for='dosageFormId'>Dosage Form</Label>
                <Select
                  inputId='dosageFormId'
                  className='react-select'
                  classNamePrefix='select'
                  isClearable
                  options={dosageForms.map(d => ({ value: d.id, label: d.name }))}
                  value={selectedDosageForm}
                  onChange={opt => {
                    setSelectedDosageForm(opt)
                    setValue('dosageFormId', opt ? opt.value : null)
                  }}
                />
                {errors.dosageFormId && <FormFeedback>{errors.dosageFormId.message}</FormFeedback>}
              </FormGroup>
            </Col>
            <Col md='12'>
              <FormGroup check>
                <Label check>
                  <Input type='checkbox' name='isActive' defaultChecked innerRef={register} /> Active
                </Label>
              </FormGroup>
            </Col>
          </Row>
          <div className='mt-2'>
            <Button.Ripple color='primary' type='submit' disabled={submitting} className='mr-1'>
              Save
            </Button.Ripple>
            <Button.Ripple color='secondary' type='button' outline onClick={() => history.push('/dashboard/medicine')}>
              Cancel
            </Button.Ripple>
          </div>
        </Form>
      </CardBody>
    </Card>
  )
}

export default MedicineCreate

