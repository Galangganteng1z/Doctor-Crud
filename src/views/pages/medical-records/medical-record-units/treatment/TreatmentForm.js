import React, { useEffect, useState, useImperativeHandle, forwardRef } from 'react'
import { TabContent, TabPane, Nav, NavItem, NavLink, Row, Col, Card, CardBody, Label, Input, CustomInput, Button } from 'reactstrap'
import { Plus, X } from 'react-feather'
import Repeater from '@src/@core/components/repeater'
import AsyncSelect from 'react-select/async'
import Select from 'react-select'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import { store } from '@src/redux/storeConfig/store.js'
import { useDispatch, useSelector } from 'react-redux'
import { getTreatments } from '@src/store/treatments/actions/index.js'
import { getDataRoles } from '@src/store/facilityRoles/actions/index.js'
import { useFacility } from '@src/utility/context/FacilityContext'
import { getDataOnly as getDataDoctor } from '@src/store/doctors/actions/index.js'
import { getData as getDataReference } from '@src/store/references/actions/index.js'
import { formatDateTimeLocal, formatDate } from '@src/utility/date/date.js'

const TreatmentForm = forwardRef(({ activeTab, setActiveTab }, ref) => {
    // State
    // const treatment = store.getState().medicalRecords.currentTreatment
    const treatment = useSelector(state => state.medicalRecords.currentTreatment)
    const [qty, setQty] = useState(treatment?.qty || '')
    const [selectedTreatment, setSelectedTreatment] = useState(null)
    const [startAt, setStartAt] = useState(treatment?.startAt ? formatDateTimeLocal(treatment.startAt) : '')
    const [endAt, setEndAt] = useState(treatment?.endAt ? formatDateTimeLocal(treatment.endAt) : '')
    const [resultAt, setResultAt] = useState(treatment?.resultAt ? formatDateTimeLocal(treatment.resultAt) : '')
    const [notes, setNotes] = useState(treatment?.notes || '')
    const [isAutoAdd, setIsAutoAdd] = useState(Boolean(treatment?.isAutoAdd) || false)
    const [isAutoAddUntil, setIsAutoAddUntil] = useState(formatDateTimeLocal(treatment?.isAutoAddUntil) || '')
    const [performers, setPerformers] = useState(Array.isArray(treatment?.performers) ? treatment.performers : [{ roleID: '' }])
    const [references, setReferences] = useState(Array.isArray(treatment?.references) ? treatment.references : [{ category: '', ref: '', note: '' }])
    const [roles, setRoles] = useState(null)
    
    // Validation states
    const [errors, setErrors] = useState({})
    const [isValidating, setIsValidating] = useState(false)

    // ** Hooks
    const { currentFacility } = useFacility()
    const dispatch = useDispatch() 

    const categoryOptions = [       
        { value: 'BodySite', label: 'BodySite' },
        { value: 'Processing', label: 'Processing' },
        { value: 'Device', label: 'Device' },
        { value: 'Container', label: 'Container' },
        { value: 'CollectionMethod', label: 'CollectionMethod' },
        { value: 'Ingredient', label: 'Ingredient' },
        { value: 'Complication', label: 'Complication' },
        { value: 'Fasting', label: 'Fasting' },
        { value: 'FollowUp', label: 'FollowUp' }
    ]     

    useEffect(() => {
        if (treatment) {
            console.log('TT')    
            console.log(treatment)

          setQty(treatment.qty || '')
          setSelectedTreatment(treatment.treatmentUUID ? {
            value: treatment.treatmentUUID,
            label: treatment.treatmentName,            
            name: treatment.treatmentName,
            type: treatment.treatmentTypeName
          } : null)
          console.log('SELECTED TREATMENT')
          console.log(treatment.treatmentUUID ? {
            value: treatment.treatmentUUID,
            label: treatment.treatmentName,            
            name: treatment.treatmentName,
            type: treatment.treatmentTypeName
          } : null)
          setStartAt(treatment.startAt ? formatDateTimeLocal(treatment.startAt) : '')
          setEndAt(treatment.endAt ? formatDateTimeLocal(treatment.endAt) : '')
          setResultAt(treatment.resultAt ? formatDateTimeLocal(treatment.resultAt) : '')
          setNotes(treatment.notes || '')
          setIsAutoAdd(Boolean(treatment.isAutoAdd))
          setIsAutoAddUntil(formatDateTimeLocal(treatment.isAutoAddUntil) || '')
          setPerformers(Array.isArray(treatment.performers) ? treatment.performers : [{ roleID: '' }])
          setReferences(Array.isArray(treatment.references) ? treatment.references : [{ category: '', ref: '', note: '' }])
        }
      }, [treatment])

    useEffect(() => {
        if (roles === null) {
            const fetchRoles = async () => {
                const data = await getDataRoles({
                    limit: 1000,
                    facility: currentFacility?.uuid
                })
                if (data) {                                    
                    const formattedRoles = data.data.map(role => ({
                        ...role,
                        value: role.id,
                        label: role.name
                    }))
                    setRoles(formattedRoles)
                }
            }
            fetchRoles()
        }    
        dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', isAutoAdd: false })    
    }, [])
     

    const addPerformer = () => {
        const updated = [...performers, { roleID: '' }]
        setPerformers(updated)
        dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', performers: updated })
    }
    const removePerformer = index => {
        const updated = performers.filter((_, i) => i !== index)        
        setPerformers(updated)
        dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', performers: updated })
    }
    const updatePerformerField = (index, field, value, field1, value1) => {
        const updated = performers.map((item, i) => (i === index ? { ...item, [field]: value, [field1]: value1 } : item))
        setPerformers(updated)
        dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', performers: updated })
    }

    const addReference = () => {
        const updated = [...references, { category: '', ref: '', note: '' }]
        setReferences(updated)
        dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', references: updated })
    }
    const removeReference = index => {
        const updated = references.filter((_, i) => i !== index)        
        setReferences(updated)
        dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', references: updated })
    }
    const updateReferenceField = (index, field, value, field1, value1) => {
        const updated = references.map((item, i) => (i === index ? { ...item, [field]: value, [field1]: value1 } : item))
        setReferences(updated)
        dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', references: updated })
    }


    // For Treatments
    const loadTreatmentOptions = (inputValue, callback) => {    
        getTreatments({
        page: 1,
        limit: 100,
        q: inputValue,
        facility: currentFacility?.uuid
        })
        .then(list => {            
            console.log(list)
            list = list?.data?.map(el => ({
                ...el,
                value: el.uuid,
                label: el.name
            }))
            callback([...list])
        })
    }

    const handleInputTreatment = newValue => {
        const val = newValue
        return val
    }

    const selectTreatment = selectedOption => {
        if (selectedOption) {      
        setSelectedTreatment({
            value: selectedOption.value,
            label: selectedOption.label,
            imageUrl: selectedOption.imageUrl,
            sip: selectedOption.sip
        })

        console.log('selectedOption')
        console.log(selectedOption)
        // Update data on store
        dispatch({
            type: 'UPDATE_TREATMENT_DATA_FORM',
            treatmentUUID: selectedOption.value,            
            treatmentName: selectedOption.name, 
            treatmentTypeName: selectedOption.type 
        })
        
        } else {
            setSelectedTreatment(null)
        console.log('Selection cleared')
        }
    }

    // For Doctors
    const loadDoctorOptions = (inputValue, callback) => {    
        getDataDoctor({
            page: 1,
            limit: 100,
            q: inputValue,
            facility: currentFacility?.uuid
        })
        .then(list => {            
            console.log('DOCTORS:', list)
            const formattedDoctors = list?.map(doctor => ({
                ...doctor,
                value: doctor.value,
                label: doctor.label
            }))
            callback(formattedDoctors || [])
        })
        .catch(error => {
            console.error('Error loading doctors:', error)
            callback([])
        })
    }

    const handleInputDoctor = newValue => {
        return newValue
    }

    const selectDoctor = (selectedOption, performerIndex) => {
        console.log(`selectedOption selectDoctor: ${selectedOption}`)
        console.log(selectedOption)
        if (selectedOption) {      
            updatePerformerField(performerIndex, 'doctorUUID', selectedOption.value, 'doctorName', selectedOption.label)
        } else {
            updatePerformerField(performerIndex, 'doctorUUID', '',  'doctorName', '')
        }
    }

    // For References
    const loadReferenceOptions = (inputValue, callback) => {    
        getDataReference({
            page: 1,
            limit: 10,
            q: inputValue,
            types: 'ICD-9,ICD-10'
        })
        .then(list => {            
            const formattedReferences = list?.data?.map(reference => ({
                ...reference,
                value: reference.id,
                label: `${reference.code} - ${reference.name}`
            }))
            callback(formattedReferences || [])
        })
        .catch(error => {
            console.error('Error loading references:', error)
            callback([])
        })
    }

    const handleInputReference = newValue => {
        return newValue
    }

    const selectReference = (selectedOption, referenceIndex) => {
        if (selectedOption) {      
            updateReferenceField(referenceIndex, 'refID', selectedOption.value, 'refName', `${selectedOption.code} - ${selectedOption.name}`)            
        } else {
            updateReferenceField(referenceIndex, 'refID', '', 'refName', '')            
        }
    }

    // Validation functions
    const validateForm = () => {
        const newErrors = {}
        
        // Treatment/Action is required
        if (!selectedTreatment) {
            newErrors.treatment = 'Treatment/Action is required'
        }
        
        // Quantity is required
        if (!qty || qty === '') {
            newErrors.qty = 'Quantity is required'
        }
        
        // Auto Add Until required only if auto is yes
        if (isAutoAdd && !isAutoAddUntil) {
            newErrors.isAutoAddUntil = 'Auto Add Until is required when Auto Add is enabled'
        }
        
        // Performer validation - if any performer is filled, both role and user must be complete
        performers.forEach((performer, index) => {
            const hasRole = performer.roleID && performer.roleID !== ''
            const hasUser = performer.doctorUUID && performer.doctorUUID !== ''
            
            if (hasRole || hasUser) {
                if (!hasRole) {
                    newErrors[`performer_${index}_role`] = 'Performer role is required'
                }
                if (!hasUser) {
                    newErrors[`performer_${index}_user`] = 'Performer user is required'
                }
            }
        })
        
        // Reference validation - if any reference is filled, both category and reference must be complete
        references.forEach((reference, index) => {
            const hasCategory = reference.category && reference.category !== ''
            const hasRef = reference.refID && reference.refID !== ''
            
            if (hasCategory || hasRef) {
                if (!hasCategory) {
                    newErrors[`reference_${index}_category`] = 'Reference category is required'
                }
                if (!hasRef) {
                    newErrors[`reference_${index}_ref`] = 'Reference is required'
                }
            }
        })
        
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const clearError = (field) => {
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev }
                delete newErrors[field]
                return newErrors
            })
        }
    }

    const handleValidation = () => {
        console.log('handleValidation')
        setIsValidating(true)
        const isValid = validateForm()
        setIsValidating(false)
        return isValid
    }

    // Expose validation function to parent component
    useImperativeHandle(ref, () => ({
        validate: handleValidation,
        isValid: Object.keys(errors).length === 0,
        errors
    }), [errors])   

    const toggle = tab => {
        if (activeTab !== tab) {
          setActiveTab(tab)
        }
    }     

    // Custom option rendering
    const CustomOption = (props) => {
        const { data, innerProps, options } = props
        const isLast = options[options.length - 1]?.value === data.value
        return (
            <div
            {...innerProps}
            className={`flex items-center pt-1 pl-1 cursor-pointer ${
              isLast ? "pb-1" : ""
            }`}
          >
            <div>
              <div className="font-medium">{data.name}</div>                            
              <small>{data.type}</small>
            </div>
          </div>
        )
    }

    return (
        <Card title='Tabs with icons'>
            <CardBody>
                <Row>
                {/* GENERAL */}
                {/* Treatment Selection using AsyncSelect - placeholder input for now */}
                <Col md='5' className='mt-1'>
                    <Label>Treatment/Action <span className='text-danger'>*</span></Label>
                    <AsyncSelect
                        isClearable={true}
                        className={`react-select ${errors.treatment ? 'is-invalid' : ''}`}
                        classNamePrefix='select'
                        name='callback-react-select'
                        loadOptions={loadTreatmentOptions}
                        defaultOptions
                        value={selectedTreatment}
                        onInputChange={handleInputTreatment}
                        onChange={(selectedOption) => {
                            selectTreatment(selectedOption)
                            clearError('treatment')
                        }}
                        components={{ Option: CustomOption }} // 👈 inject custom component
                        styles={{
                            option: (provided) => ({
                              ...provided,
                              backgroundColor: "transparent", // disable built-in background
                              "&:active": { backgroundColor: "transparent" }
                            })
                        }}
                    />
                    {errors.treatment && <div className='invalid-feedback d-block'>{errors.treatment}</div>}
                </Col>
                {/* Qty */}
                <Col md='2' className='mt-1'>
                    <Label>Quantity <span className='text-danger'>*</span></Label>                    
                    <Input 
                        placeholder="Quantity" 
                        type="number" 
                        className={errors.qty ? 'is-invalid' : ''}
                        onChange={e => {
                            const value = e.target.value === '' ? '' : parseFloat(e.target.value, 10)
                            setQty(value)
                            dispatch({ 
                                type: 'UPDATE_TREATMENT_DATA_FORM', 
                                qty: value
                            })
                            clearError('qty')
                        }}
                        value={qty}
                    />
                    {errors.qty && <div className='invalid-feedback d-block'>{errors.qty}</div>}
                </Col>
                {/* Is Auto Add */}
                <Col md='1' className='mt-1'>
                    <Label className='d-block'>Auto </Label>
                    <CustomInput type='switch' id='isAutoAdd' name='isAutoAdd' label={isAutoAdd ? 'Yes' : 'No'}
                        checked={isAutoAdd}
                        onChange={e => {
                            setIsAutoAdd(e.target.checked)
                            dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', isAutoAdd: e.target.checked })
                        }}
                    />
                </Col>
                <Col md='4' className='mt-1'>
                    {isAutoAdd && (
                        <div>
                            <Label>Auto Add Until <span className='text-danger'>*</span></Label>
                            <Input 
                                type="datetime-local"
                                className={errors.isAutoAddUntil ? 'is-invalid' : ''}
                                onChange={e => {
                                    setIsAutoAddUntil(e.target.value)
                                    dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', isAutoAddUntil: formatDate(e.target.value) })
                                    clearError('isAutoAddUntil')
                                }}
                                value={isAutoAddUntil}
                            />
                            {errors.isAutoAddUntil && <div className='invalid-feedback d-block'>{errors.isAutoAddUntil}</div>}
                        </div>
                    )}
                </Col>
                {/* Start At  using time input */}
                <Col md='4' className='mt-1'>
                    <Label>Start At</Label>
                    <Input type="datetime-local" 
                        onChange={e => {
                            setStartAt(e.target.value)
                            dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', startAt: formatDate(e.target.value) })
                        }}
                        value={startAt}
                    />
                </Col>
                {/* End At  using time input */}
                <Col md='4' className='mt-1'>
                    <Label>End At</Label>
                    <Input type="datetime-local" 
                        onChange={e => {
                            setEndAt(e.target.value)
                            dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', endAt: formatDate(e.target.value) })
                        }}
                        value={endAt}
                    />
                </Col>
                {/* Result At  using time input */}
                <Col md='4' className='mt-1'>
                    <Label>Result At</Label>
                    <Input type="datetime-local" 
                        onChange={e => {
                            setResultAt(e.target.value)
                            dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', resultAt: formatDate(e.target.value) })
                        }}
                        value={resultAt}
                    />
                </Col>
                {/* Notes use textarea */}
                <Col md='12' className='mt-1'>
                    <Label>Notes</Label>
                    <Input type="textarea" rows="3"
                        onChange={e => {
                            setNotes(e.target.value)
                            dispatch({ type: 'UPDATE_TREATMENT_DATA_FORM', notes: e.target.value })
                        }}
                        value={notes}
                    />
                </Col>                

                <Col md='12' className='mt-1'>
                    <div className='divider'>
                        <div className='divider-text'>Performer</div>
                    </div>
                </Col>                
                {/* PERFORMER - Repeater */}
                <Col md='12' className='mt-1'>
                    <Repeater count={performers.length}>
                        {index => (
                            <Row key={`performer-${index}`}>
                                <Col md='4' className='mt-1'>
                                    <Label>Performer Role</Label>                                   
                                     <Select                                
                                        className={`react-select ${errors[`performer_${index}_role`] ? 'is-invalid' : ''}`}
                                        classNamePrefix='select'
                                        options={roles}
                                        isClearable={true}
                                        menuPortalTarget={document.body}
                                        styles={{
                                            menuPortal: base => ({ ...base, zIndex: 9999 })
                                        }}
                                        onChange={e => {
                                            console.log('LOGGING')
                                            console.log(e)
                                            console.log(e?.label)
                                            updatePerformerField(index, 'roleID', e?.value, 'roleName', e?.label)
                                            clearError(`performer_${index}_role`)
                                        }}   
                                        value={performers[index]?.roleID ? {value: performers[index].roleID, label: performers[index].roleName} : null}                                     
                                     />
                                     {errors[`performer_${index}_role`] && <div className='invalid-feedback d-block'>{errors[`performer_${index}_role`]}</div>}
                                </Col>
                                <Col md='7' className='mt-1'>
                                    <Label>Performer User</Label>
                                    <AsyncSelect
                                        isClearable={true}
                                        className={`react-select ${errors[`performer_${index}_user`] ? 'is-invalid' : ''}`}
                                        classNamePrefix='select'
                                        name={`performer-user-${index}`}
                                        loadOptions={loadDoctorOptions}
                                        defaultOptions
                                        onInputChange={handleInputDoctor}
                                        onChange={(selectedOption) => {
                                            selectDoctor(selectedOption, index)
                                            clearError(`performer_${index}_user`)
                                        }}
                                        placeholder="Search doctor"
                                        value={performers[index]?.doctorUUID ? {value: performers[index].doctorUUID, label: performers[index].doctorName} : null}                                     
                                    />
                                    {errors[`performer_${index}_user`] && <div className='invalid-feedback d-block'>{errors[`performer_${index}_user`]}</div>}
                                </Col>
                                <Col md='1' className='mt-1 d-flex'>
                                    <Button.Ripple className='btn-icon' color='flat-danger' onClick={() => removePerformer(index)}>
                                        <X size={16} />
                                    </Button.Ripple>
                                </Col>
                            </Row>
                        )}
                    </Repeater>
                    <div className='mt-1'>
                        <Button.Ripple className='btn-icon' color='primary' onClick={addPerformer}>
                            <Plus size={16} />
                        </Button.Ripple>
                    </div>
                </Col>
                <Col md='12' className='mt-1'>
                    <div className='divider'>
                        <div className='divider-text'>References</div>
                    </div>
                </Col>
                
                {/* REFERENCE - Repeater */}
                <Col md='12' className='mt-1'>
                    <Repeater count={references.length}>
                        {index => (
                            <Row key={`reference-${index}`} >
                                <Col md='4' className='mt-1'>
                                    <Label>Reference Category</Label>                                   
                                    <Select                                
                                        className={`react-select ${errors[`reference_${index}_category`] ? 'is-invalid' : ''}`}
                                        classNamePrefix='select'
                                        options={categoryOptions}
                                        isClearable={true}
                                        menuPortalTarget={document.body}
                                        styles={{
                                            menuPortal: base => ({ ...base, zIndex: 9999 })
                                        }}
                                        onChange={e => {
                                            updateReferenceField(index, 'category', e?.value)
                                            clearError(`reference_${index}_category`)
                                        }}
                                        value={categoryOptions.find(opt => opt.value === references[index]?.category)}
                                    />
                                    {errors[`reference_${index}_category`] && <div className='invalid-feedback d-block'>{errors[`reference_${index}_category`]}</div>}
                                </Col>
                                <Col md='4' className='mt-1'>
                                    <Label>Reference</Label>
                                    <AsyncSelect
                                        isClearable={true}
                                        className={`react-select ${errors[`reference_${index}_ref`] ? 'is-invalid' : ''}`}
                                        classNamePrefix='select'
                                        name={`reference-${index}`}
                                        loadOptions={loadReferenceOptions}
                                        defaultOptions
                                        onInputChange={handleInputReference}
                                        onChange={(selectedOption) => {
                                            console.log('REF CHANGED')
                                            console.log(selectedOption)
                                            selectReference(selectedOption, index)
                                            clearError(`reference_${index}_ref`)
                                        }}
                                        placeholder="Search reference"
                                        menuPlacement="top"
                                        menuPortalTarget={document.body}
                                        styles={{
                                            menuPortal: base => ({ ...base, zIndex: 9999 })
                                        }}
                                        value={references[index]?.refID ? {value: references[index].refID, label: references[index].refName} : null}
                                    />
                                    {errors[`reference_${index}_ref`] && <div className='invalid-feedback d-block'>{errors[`reference_${index}_ref`]}</div>}
                                </Col>
                                <Col md='3' className='mt-1'>
                                    <Label>Reference Note</Label>
                                    <Input type='textarea' rows='2'
                                        onChange={e => updateReferenceField(index, 'note', e.target.value)}
                                        value={references[index]?.note || ''}
                                    />
                                </Col>
                                <Col md='1' className='mt-1 d-flex'>
                                    <Button.Ripple className='btn-icon' color='flat-danger' onClick={() => removeReference(index)}>
                                        <X size={16} />
                                    </Button.Ripple>
                                </Col>
                            </Row>
                        )}
                    </Repeater>
                    <div className='mt-1'>
                        <Button.Ripple className='btn-icon' color='primary' onClick={addReference}>
                            <Plus size={16} />
                        </Button.Ripple>
                    </div>
                </Col>
                </Row>    
            </CardBody>  
        </Card>    
    )
})

export default TreatmentForm