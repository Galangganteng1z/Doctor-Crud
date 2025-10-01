// src/views/pages/doctor/DoctorForm.js
import React, { useEffect, useState, useCallback } from 'react'
import {
  Card, CardHeader, CardBody, CardTitle, Form,
  Row, Col, FormGroup, Label, Input, Button, FormFeedback
} from 'reactstrap'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Image } from 'react-feather'
import Breadcrumbs from '@components/breadcrumbs'
import Swal from 'sweetalert2'
import { useDispatch, useSelector } from 'react-redux'
import { createDoctor, updateDoctor, uploadDoctorPhoto, getDataDetail } from '@src/store/doctors/actions'

const DoctorForm = () => {
  const dispatch = useDispatch()
  const { saving, uploading, selectedDoctorData } = useSelector(state => state.doctors || { saving: false, uploading: false, selectedDoctorData: null })

  const defaultForm = {
    name: '',
    nik: '',
    sip: '',
    phone: '',
    address: '',
    isActive: true,
    satuSehatPractitionerID: '',
    photo: null
  }

  const [form, setForm] = useState(defaultForm)
  const [errors, setErrors] = useState({})
  const [isEditMode, setIsEditMode] = useState(false)
  const [editId, setEditId] = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)
  const [loading, setLoading] = useState(false)

  // Validation helpers
  const validators = {
    name: (v) => {
      const value = (v || '').trim()
      if (!value) return 'Name is required'
      if (value.length < 3) return 'Name must be at least 3 characters'
      return ''
    },
    nik: (v) => {
      const value = (v || '').trim()
      if (!value) return ''
      if (!/^\d+$/.test(value)) return 'NIK must be numeric'
      if (value.length !== 16) return 'NIK must be 16 digits'
      return ''
    },
    sip: (v) => {
      const value = (v || '').trim()
      if (!value) return 'SIP is required'
      if (value.length < 3) return 'SIP must be at least 3 characters'
      return ''
    },
    phone: (v) => {
      const value = (v || '').trim()
      if (!value) return 'Phone number is required'
      if (!/^\d+$/.test(value)) return 'Phone must be numeric'
      if (value.length < 8) return 'Phone must be at least 8 digits'
      return ''
    },
    satuSehatPractitionerID: (v) => {
      const value = (v || '').trim()
      if (!value) return ''
      if (value.length < 3) return 'SatuSehat Practitioner ID must be at least 3 characters'
      return ''
    }
  }

  const validateField = (name, value) => {
    if (validators[name]) {
      const msg = validators[name](value)
      setErrors(prev => ({ ...prev, [name]: msg }))
      return msg
    }
    return ''
  }

  const validateForm = () => {
    const names = ['name', 'nik', 'sip', 'phone', 'satuSehatPractitionerID']
    const result = {}
    let hasError = false
    names.forEach(n => {
      const msg = validateField(n, form[n])
      if (msg) hasError = true
      result[n] = msg
    })
    setErrors(prev => ({ ...prev, ...result }))
    return !hasError
  }

  // Dropzone configuration
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      const errors = rejectedFiles.map(file => file.errors.map(error => error.message).join(', '))
      Swal.fire('Error', `File upload failed: ${errors.join('; ')}`, 'error')
      return
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0]
      setForm(prev => {
        const newForm = Object.assign({}, prev)
        newForm.photo = file
        return newForm
      })
      
      // Create preview URL
      const previewUrl = URL.createObjectURL(file)
      setPhotoPreview(previewUrl)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false
  })

  // Cleanup preview URL when component unmounts
  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview)
      }
    }
  }, [photoPreview])

  // Function to get URL parameters
  function getUrlParams() {
    const urlParams = new URLSearchParams(window.location.search)
    const params = {}
    for (const [key, value] of urlParams.entries()) {
      params[key] = value
    }
    return params
  }

  // Detect edit mode from URL and fetch detail
  useEffect(() => {
    const params = getUrlParams()
    if (params.id) {
      setIsEditMode(true)
      setEditId(params.id)
      // Fetch detail from API to prefill form
      try {
        dispatch(getDataDetail({ doctorUUID: params.id }))
      } catch (e) {
        // ignore
      }
    }
  }, [dispatch])

  // When detail data is available, prefill the form
  useEffect(() => {
    if (!isEditMode || !selectedDoctorData) return
    const d = selectedDoctorData || {}
    const next = {
      name: d.name || '',
      nik: d.nik || '',
      sip: d.sip || '',
      phone: d.phone || '',
      address: d.address || '',
      isActive: Boolean(d.isActive !== undefined ? d.isActive : true),
      satuSehatPractitionerID: d.satuSehatPractitionerID || d.satu_sehat_practitioner_id || '',
      photo: null
    }
    setForm(next)
    // Prefill preview if image/url exists
    if (d.imageUrl || d.photoUrl) {
      setPhotoPreview(d.imageUrl || d.photoUrl)
    }
  }, [isEditMode, selectedDoctorData])

  const handleChange = e => {
    const { name, value, type, checked } = e.target

    const numericFields = ['phone', 'nik']
    if (numericFields.includes(name)) {
      if (!/^\d*$/.test(value)) return 
    }

    const next = Object.assign({}, form, { [name]: type === 'checkbox' ? checked : value })
    setForm(next)
    validateField(name, next[name])
  }

  const handleRemovePhoto = () => {
    setForm(prev => {
      const newForm = Object.assign({}, prev)
      newForm.photo = null
      return newForm
    })
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview)
      setPhotoPreview(null)
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()

    try {
      setLoading(true)

      const ok = validateForm()
      if (!ok) {
        setLoading(false)
        Swal.fire({ icon: 'error', title: 'Validation error', text: 'Please fix the highlighted fields.' })
        return
      }

      // Build payload for API
      const payload = {
        name: form.name,
        nik: form.nik || undefined,
        sip: form.sip,
        phone: form.phone,
        address: form.address || undefined,
        satuSehatPractitionerID: form.satuSehatPractitionerID || undefined,
        isActive: !!form.isActive
      }

      // Create or Update via Redux thunks
      let doctorId = editId
      if (isEditMode && editId) {
        const res = await dispatch(updateDoctor({ id: editId, payload }))
        if (res.error) throw new Error((res.payload && typeof res.payload === 'string') ? res.payload : (res.error.message || 'Update failed'))
        doctorId = editId
      } else {
        const res = await dispatch(createDoctor(payload))
        if (res.error) throw new Error((res.payload && typeof res.payload === 'string') ? res.payload : (res.error.message || 'Create failed'))
        // Try to read id from response meta if available (RTK returns payload)
        if (res.payload && (res.payload.id || res.payload.uuid)) {
          doctorId = res.payload.id || res.payload.uuid
        }
      }

      // Upload photo if provided and we have an id
      if (form.photo && doctorId) {
        const resUp = await dispatch(uploadDoctorPhoto({ id: doctorId, file: form.photo }))
        if (resUp.error) throw new Error((resUp.payload && typeof resUp.payload === 'string') ? resUp.payload : (resUp.error.message || 'Upload photo failed'))
      }

      await Swal.fire({
        title: 'Success!',
        text: isEditMode ? 'Doctor data updated successfully!' : 'Doctor data saved successfully!',
        icon: 'success',
        confirmButtonText: 'OK'
      })

      window.location.href = '/dashboard/doctor/list'
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Doctor save error:', error)
      Swal.fire({
        title: 'Error!',
        text: error?.message || 'Failed to process doctor data',
        icon: 'error',
        confirmButtonText: 'OK'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setForm(defaultForm)
    setErrors({})
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview)
      setPhotoPreview(null)
    }
  }

  return (
    <>
      <Breadcrumbs breadCrumbTitle='Doctor' breadCrumbParent='Dashboard' breadCrumbActive={isEditMode ? 'Edit Doctor' : 'New Doctor'} />
      <Card className='mb-2'>
      <CardBody>
        <Form onSubmit={handleSubmit}>
          <Row>
            {/* Identity Information */}
            <Col md='6'>
              <FormGroup>
                <Label>Name *</Label>
                <Input 
                  name='name' 
                  value={form.name} 
                  onChange={handleChange} 
                  required
                  placeholder='Enter doctor name' 
                  invalid={!!errors.name}
                />
                {errors.name && (<FormFeedback>{errors.name}</FormFeedback>)}
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label>NIK</Label>
                <Input 
                  name='nik' 
                  value={form.nik} 
                  onChange={handleChange} 
                  placeholder='Enter NIK number' 
                  invalid={!!errors.nik}
                />
                {errors.nik && (<FormFeedback>{errors.nik}</FormFeedback>)}
              </FormGroup>
            </Col>

            <Col md='6'>
              <FormGroup>
                <Label>SIP *</Label>
                <Input 
                  name='sip' 
                  value={form.sip} 
                  onChange={handleChange} 
                  required
                  placeholder='Enter SIP number' 
                  invalid={!!errors.sip}
                />
                {errors.sip && (<FormFeedback>{errors.sip}</FormFeedback>)}
              </FormGroup>
            </Col>
            <Col md='6'>
              <FormGroup>
                <Label>Phone Number *</Label>
                <Input
                  type='tel'
                  name='phone'
                  pattern='[0-9]*'
                  inputMode='numeric'
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder='Enter phone number'
                  invalid={!!errors.phone}
                />
                {errors.phone && (<FormFeedback>{errors.phone}</FormFeedback>)}
              </FormGroup>
            </Col>

            <Col xs='12'>
              <hr />
            </Col>

            {/* Address Information */}
            <Col md='12'>
              <FormGroup>
                <Label>Address</Label>
                <Input 
                  type='textarea' 
                  name='address' 
                  value={form.address} 
                  onChange={handleChange} 
                  placeholder='Enter complete address'
                  rows={3}
                />
              </FormGroup>
            </Col>

            <Col xs='12'>
              <hr />
            </Col>

            {/* Additional Information */}
            <Col md='6'>
              <FormGroup>
                <Label>SatuSehat Practitioner ID</Label>
                <Input 
                  name='satuSehatPractitionerID' 
                  value={form.satuSehatPractitionerID} 
                  onChange={handleChange} 
                  placeholder='Enter SatuSehat Practitioner ID' 
                  invalid={!!errors.satuSehatPractitionerID}
                />
                {errors.satuSehatPractitionerID && (<FormFeedback>{errors.satuSehatPractitionerID}</FormFeedback>)}
              </FormGroup>
            </Col>

            <Col md='6'>
              <FormGroup check className='mt-4'>
                <Label check>
                  <Input 
                    type='checkbox' 
                    name='isActive' 
                    checked={form.isActive} 
                    onChange={handleChange} 
                  /> Is Active
                </Label>
              </FormGroup>
            </Col>

            <Col xs='12'>
              <hr />
            </Col>

            {/* Photo Upload - Moved to before submit buttons */}
            <Col xs='12' className='mb-3'>
              <FormGroup>
                <Label>Doctor Photo</Label>
                <div className='d-flex gap-3 align-items-start'>
                  {photoPreview ? (
                    <div className='position-relative'>
                      <img 
                        src={photoPreview} 
                        alt="Doctor preview" 
                        className='rounded border'
                        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                      />
                      <Button
                        size='sm'
                        color='danger'
                        className='position-absolute top-0 end-0'
                        style={{ transform: 'translate(50%, -50%)' }}
                        onClick={handleRemovePhoto}
                      >
                        <X size={12} />
                      </Button>
                      <div 
                        {...getRootProps()} 
                        className='position-absolute bottom-0 start-0 cursor-pointer'
                        style={{ transform: 'translate(-25%, 25%)' }}
                      >
                        <input {...getInputProps()} />
                        <div className='bg-primary text-white rounded-circle d-flex align-items-center justify-content-center' style={{ width: '32px', height: '32px' }}>
                          <Upload size={16} />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div 
                      {...getRootProps()} 
                      className={`border-2 border-dashed rounded p-4 text-center cursor-pointer flex-grow-1 ${
                        isDragActive ? (isDragReject ? 'border-danger bg-danger bg-opacity-10' : 'border-primary bg-primary bg-opacity-10') : 'border-secondary'
                      }`}
                      style={{ minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <input {...getInputProps()} />
                      <div>
                        {isDragActive ? (
                          <div>
                            <Upload size={24} className='mb-2' />
                            <p className='mb-0'>
                              {isDragReject ? 'File type not supported!' : 'Drop the photo here...'}
                            </p>
                          </div>
                        ) : (
                          <div>
                            <Image size={24} className='mb-2 text-muted' />
                            <p className='mb-1 fw-semibold'>Upload Photo</p>
                            <p className='mb-0 text-muted small'>
                              Drag & drop a photo here, or click to select
                            </p>
                            <p className='mb-0 text-muted small'>
                              Supports: JPG, PNG, GIF, WebP (Max: 5MB)
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </FormGroup>
            </Col>
          </Row>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            <Button type='button' color='secondary' onClick={handleClear} disabled={loading || saving}>
              Clear
            </Button>
            <Button type='submit' color='primary' disabled={loading || saving}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  {isEditMode ? 'Updating...' : 'Saving...'}
                </>
              ) : (
                isEditMode ? 'Update' : 'Save'
              )}
            </Button>
          </div>
        </Form>
      </CardBody>
    </Card>
    </>
  )
}

export default DoctorForm
