import React, { useEffect, useState, useImperativeHandle, forwardRef } from 'react'
import { TabContent, TabPane, Nav, NavItem, NavLink, Row, Col, Card, CardBody, Label, Input, Button } from 'reactstrap'
import { Plus, X } from 'react-feather'
import Repeater from '@src/@core/components/repeater'
import AsyncSelect from 'react-select/async'
import Select from 'react-select'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import { useDispatch, useSelector } from 'react-redux'
import { getMedicines } from '@src/store/medicines/actions/index.js'
import { getData as getDataReference } from '@src/store/references/actions/index.js'
import { useFacility } from '@src/utility/context/FacilityContext'

const MedicineForm = forwardRef(({ activeTab, setActiveTab }, ref) => {
    // State
    const medicineData = useSelector(state => state.medicalRecords.currentMedicine)

    const [selectedMedicine, setSelectedMedicine] = useState(null)
    const [qty, setQty] = useState(medicineData?.qty || '')
    const [notes, setNotes] = useState(medicineData?.notes || '')
    const [dosageInstruction, setDosageInstruction] = useState(medicineData?.dosageInstruction || '')
    const [frequency, setFrequency] = useState(medicineData?.frequency || '')
    const [period, setPeriod] = useState(medicineData?.period || '')
    const [periodUnit, setPeriodUnit] = useState(medicineData?.periodUnit || null)
    const [daySupply, setDaySupply] = useState(medicineData?.daySupply || '')
    const [intent, setIntent] = useState(null)
    const [priority, setPriority] = useState(null)
    const [courseOfTherapy, setCourseOfTherapy] = useState(null)
    const [additionalInstruction, setAdditionalInstruction] = useState(null)
    const [site, setSite] = useState(null)
    const [route, setRoute] = useState(null)
    const [method, setMethod] = useState(null)

    const [reasons, setReasons] = useState(medicineData?.reasons ? medicineData.reasons : [{ note: '', reasonReference: null }])
    const [ingredients, setIngredients] = useState(medicineData?.ingredients ? medicineData.ingredients : [{ note: '', ingredientReference: null, numeratorValue: '', numeratorReference: null, denominatorValue: '', denominatorReference: null }])

    // Validation states
    const [errors, setErrors] = useState({})
    const [isValidating, setIsValidating] = useState(false)

    // Local tab state for this component
    const [localActiveTab, setLocalActiveTab] = useState('1')

    // ** Hooks
    const { currentFacility } = useFacility()
    const dispatch = useDispatch()

    // Options for Period Unit
    const periodUnitOptions = [
        { value: 'minute', label: 'Minute' },
        { value: 'hour', label: 'Hour' },
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
        { value: 'year', label: 'Year' }
    ]

    // Helper function to format reference data for Select components
    const formatReferenceOption = (ref) => (ref ? { value: ref.id, label: ref.name } : null)

    useEffect(() => {
        if (medicineData) {
            setSelectedMedicine(medicineData.medicineUUID ? {
                value: medicineData.medicineUUID,
                label: medicineData.medicineName,
                name: medicineData.medicineName                
            } : null)
            setQty(medicineData.qty || '')
            setNotes(medicineData.notes || '')
            setDosageInstruction(medicineData.dosageInstruction || '')
            setFrequency(medicineData.frequency || '')
            setPeriod(medicineData.period || '')
            setPeriodUnit(periodUnitOptions.find(opt => opt.value === medicineData.periodUnit) || null)
            setDaySupply(medicineData.daySupply || '')

            // Set AsyncSelect values from medicineData
            setIntent(formatReferenceOption(medicineData.intent))
            setPriority(formatReferenceOption(medicineData.priority))
            setCourseOfTherapy(formatReferenceOption(medicineData.courseOfTherapy))
            setAdditionalInstruction(formatReferenceOption(medicineData.additionalInstruction))
            setSite(formatReferenceOption(medicineData.site))
            setRoute(formatReferenceOption(medicineData.route))
            setMethod(formatReferenceOption(medicineData.method))
           
            setReasons(medicineData.reasons ? Array.from(Object.values(medicineData.reasons)) : [{ note: '', reasonReference: null }])
            setIngredients(medicineData.ingredients ? Array.from(Object.values(medicineData.ingredients)) : [{ note: '', ingredientReference: null, numeratorValue: '', numeratorReference: null, denominatorValue: '', denominatorReference: null }])
        }
    }, [medicineData])

    // Repeater functions for Reasons
    const addReason = () => {
        console.log('reasons :::')
        console.log(reasons)
        
        const updated = [...reasons, { note: '', reasonReference: null }]
        setReasons(updated)
        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', reasons: updated })
    }
    const removeReason = index => {
        const updated = reasons.filter((_, i) => i !== index)
        setReasons(updated)
        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', reasons: updated })
    }
    const updateReasonField = (index, field, value, refField = null, refValue = null) => {
        console.log(`INDEX : ${index}`)
        console.log(`FIELD : ${field}`)
        console.log(`VALUE : ${value}`)

        const updated = reasons.map((item, i) => {
            if (i === index) {
                const newItem = { ...item, [field]: value }
                if (refField && refValue !== null) {
                    newItem[refField] = refValue
                }
                return newItem
            }
            return item
        })

        console.log(updated)
        
        setReasons(updated)
        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', reasons: updated })
    }

    // Repeater functions for Ingredients
    const addIngredient = () => {
        const updated = [...ingredients, { note: '', ingredientReference: null, numeratorValue: '', numeratorReference: null, denominatorValue: '', denominatorReference: null }]
        setIngredients(updated)
        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', ingredients: updated })
    }
    const removeIngredient = index => {
        const updated = ingredients.filter((_, i) => i !== index)
        setIngredients(updated)
        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', ingredients: updated })
    }
    const updateIngredientField = (index, field, value, refField = null, refValue = null) => {
        const updated = ingredients.map((item, i) => {
            if (i === index) {
                const newItem = { ...item, [field]: value }
                if (refField && refValue !== null) {
                    newItem[refField] = refValue
                }
                return newItem
            }
            return item
        })
        setIngredients(updated)
        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', ingredients: updated })
    }
    
    const loadMedicineOptions = (inputValue, callback) => {
        getMedicines({
            page: 1,
            limit: 100,
            q: inputValue,
            facility: currentFacility?.uuid
        })
            .then(list => {
                const formattedList = list?.data?.map(el => ({
                    ...el,
                    value: el.uuid,
                    label: el.name
                }))
                callback(formattedList || [])
            })
            .catch(error => {
                console.error('Error loading medicines:', error)
                callback([])
            })
    }

    const handleInputMedicine = newValue => newValue

    const selectMedicine = selectedOption => {
        if (selectedOption) {
            setSelectedMedicine({
                value: selectedOption.value,
                label: selectedOption.label,
                name: selectedOption.name,
                type: selectedOption.type
            })
            dispatch({
                type: 'UPDATE_MEDICINE_DATA_FORM',
                medicineUUID: selectedOption.value,
                medicineName: selectedOption.name                
            })
        } else {
            setSelectedMedicine(null)
            dispatch({
                type: 'UPDATE_MEDICINE_DATA_FORM',
                medicineUUID: null,
                medicineName: null                
            })
        }
    }

    // For References (generalized loader)
    const loadGenericReferenceOptions = (inputValue, callback, types) => {
        getDataReference({
            page: 1,
            limit: 20,
            q: inputValue,
            types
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
                console.error(`Error loading references for types ${types}:`, error)
                callback([])
            })
    }

    const handleSelectReference = (setter, dispatchField, selectedOption) => {
        if (selectedOption) {
            setter(selectedOption)
            dispatch({
                type: 'UPDATE_MEDICINE_DATA_FORM',
                [dispatchField]: { id: selectedOption.value, name: selectedOption.name, code: selectedOption.code }
            })
        } else {
            setter(null)
            dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', [dispatchField]: null })
        }
    }

    // Validation functions
    const validateForm = () => {
        const newErrors = {}

        // Main fields validation (Tab 1)
        if (!selectedMedicine) {
            newErrors.medicine = 'Medicine is required'
        }
        if (!qty || qty === '') {
            newErrors.qty = 'Quantity is required'
        }
        if (!dosageInstruction) {
            newErrors.dosageInstruction = 'Dosage Instruction is required'
        }
        if (!frequency || frequency === '') {
            newErrors.frequency = 'Frequency is required'
        }
        if (!period || period === '') {
            newErrors.period = 'Period is required'
        }
        if (!periodUnit) {
            newErrors.periodUnit = 'Period Unit is required'
        }
        if (!daySupply || daySupply === '') {
            newErrors.daySupply = 'Day Supply is required'
        }

        // Reasons validation (Tab 2)
        reasons.forEach((reason, index) => {
            const hasNote = reason.note && reason.note.trim() !== ''
            const hasRef = reason.reasonReference && reason.reasonReference.value !== ''

            if (hasNote || hasRef) {
                if (!hasNote) {
                    newErrors[`reason_${index}_note`] = 'Reason note is required if reference is provided'
                }
                if (!hasRef) {
                    newErrors[`reason_${index}_ref`] = 'Reason reference is required if note is provided'
                }
            }
        })

        // Ingredients validation (Tab 3)
        ingredients.forEach((ingredient, index) => {
            const hasNote = ingredient.note && ingredient.note.trim() !== ''
            const hasIngredientRef = ingredient.ingredientReference && ingredient.ingredientReference.value !== ''
            const hasNumeratorValue = ingredient.numeratorValue && ingredient.numeratorValue !== ''
            const hasNumeratorRef = ingredient.numeratorReference && ingredient.numeratorReference.value !== ''
            const hasDenominatorValue = ingredient.denominatorValue && ingredient.denominatorValue !== ''
            const hasDenominatorRef = ingredient.denominatorReference && ingredient.denominatorReference.value !== ''

            // If any ingredient field is filled, validate all required ingredient fields
            if (hasNote || hasIngredientRef || hasNumeratorValue || hasNumeratorRef || hasDenominatorValue || hasDenominatorRef) {
                if (!hasIngredientRef) {
                    newErrors[`ingredient_${index}_ingredientRef`] = 'Ingredient Reference is required'
                }
                if (hasNumeratorValue || hasNumeratorRef) {
                    if (!hasNumeratorValue) newErrors[`ingredient_${index}_numeratorValue`] = 'Numerator Value is required'
                    if (!hasNumeratorRef) newErrors[`ingredient_${index}_numeratorRef`] = 'Numerator Reference is required'
                }
                if (hasDenominatorValue || hasDenominatorRef) {
                    if (!hasDenominatorValue) newErrors[`ingredient_${index}_denominatorValue`] = 'Denominator Value is required'
                    if (!hasDenominatorRef) newErrors[`ingredient_${index}_denominatorRef`] = 'Denominator Reference is required'
                }
            }
        })

        setErrors(newErrors)

        // Determine the first tab with an error
        let firstErrorTab = null
        const errorKeys = Object.keys(newErrors)
        if (errorKeys.length > 0) {
            const firstErrorKey = errorKeys[0]
            if (firstErrorKey.startsWith('reason_')) {
                firstErrorTab = '2'
            } else if (firstErrorKey.startsWith('ingredient_')) {
                firstErrorTab = '3'
            } else {
                firstErrorTab = '1' // Default to tab 1 for main fields
            }
        }

        return { isValid: errorKeys.length === 0, firstErrorTab }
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
        setIsValidating(true)
        const { isValid, firstErrorTab } = validateForm()
        setIsValidating(false)
        if (!isValid && firstErrorTab) {
            setLocalActiveTab(firstErrorTab) // Switch to the tab with the first error
        }
        return isValid
    }

    // Expose validation function to parent component
    useImperativeHandle(ref, () => ({
        validate: handleValidation,
        isValid: Object.keys(errors).length === 0,
        errors
    }), [errors, selectedMedicine, qty, dosageInstruction, frequency, period, periodUnit, daySupply, intent, priority, courseOfTherapy, additionalInstruction, site, route, method, reasons, ingredients])

    // Custom option rendering for Medicine AsyncSelect
    const CustomOption = (props) => {
        const { data, innerProps, options } = props
        const isLast = options[options.length - 1]?.value === data.value
        return (
            <div
                {...innerProps}
                className={`flex items-center pt-1 pl-1 cursor-pointer ${isLast ? "pb-1" : ""}`}
            >
                <div>
                    <div className="font-medium">{data.name}</div>
                    <small>{data.code}</small>
                </div>
            </div>
        )
    }

    const toggleLocalTab = tab => {
        if (localActiveTab !== tab) {
            setLocalActiveTab(tab)
        }
    }

    return (
        <Card title='Medicine Form'>
            <CardBody>
                <Nav tabs>
                    <NavItem>
                        <NavLink
                            active={localActiveTab === '1'}
                            onClick={() => {
                                toggleLocalTab('1')
                            }}
                        >
                            Medicine Info
                        </NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink
                            active={localActiveTab === '2'}
                            onClick={() => {
                                toggleLocalTab('2')
                            }}
                        >
                            Reasons
                        </NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink
                            active={localActiveTab === '3'}
                            onClick={() => {
                                toggleLocalTab('3')
                            }}
                        >
                            Ingredients
                        </NavLink>
                    </NavItem>
                </Nav>
                <TabContent className='py-50' activeTab={localActiveTab}>
                    <TabPane tabId='1'>
                        <Row>
                            {/* Medicine Selection */}
                            <Col md='6' className='mt-1'>
                                <Label>Medicine <span className='text-danger'>*</span></Label>
                                <AsyncSelect
                                    isClearable={true}
                                    className={`react-select ${errors.medicine ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    name='medicine-select'
                                    loadOptions={loadMedicineOptions}
                                    defaultOptions
                                    value={selectedMedicine}
                                    onInputChange={handleInputMedicine}
                                    onChange={(selectedOption) => {
                                        selectMedicine(selectedOption)
                                        clearError('medicine')
                                    }}
                                    components={{ Option: CustomOption }}
                                    styles={{
                                        option: (provided) => ({
                                            ...provided,
                                            backgroundColor: "transparent",
                                            "&:active": { backgroundColor: "transparent" }
                                        })
                                    }}
                                />
                                {errors.medicine && <div className='invalid-feedback d-block'>{errors.medicine}</div>}
                            </Col>
                            {/* Quantity */}
                            <Col md='2' className='mt-1'>
                                <Label>Quantity <span className='text-danger'>*</span></Label>
                                <Input
                                    placeholder="Quantity"
                                    type="number"
                                    className={errors.qty ? 'is-invalid' : ''}
                                    onChange={e => {
                                        const value = e.target.value === '' ? '' : parseFloat(e.target.value, 10)
                                        setQty(value)
                                        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', qty: value })
                                        clearError('qty')
                                    }}
                                    value={qty}
                                />
                                {errors.qty && <div className='invalid-feedback d-block'>{errors.qty}</div>}
                            </Col>
                            {/* Day Supply */}
                            <Col md='4' className='mt-1'>
                                <Label>Day Supply <span className='text-danger'>*</span></Label>
                                <Input
                                    placeholder="Day Supply"
                                    type="number"
                                    className={errors.daySupply ? 'is-invalid' : ''}
                                    onChange={e => {
                                        const value = e.target.value === '' ? '' : parseFloat(e.target.value, 10)
                                        setDaySupply(value)
                                        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', daySupply: value })
                                        clearError('daySupply')
                                    }}
                                    value={daySupply}
                                />
                                {errors.daySupply && <div className='invalid-feedback d-block'>{errors.daySupply}</div>}
                            </Col>

                            {/* Dosage Instruction */}
                            <Col md='12' className='mt-1'>
                                <Label>Dosage Instruction <span className='text-danger'>*</span></Label>
                                <Input type="textarea" rows="2"
                                    className={errors.dosageInstruction ? 'is-invalid' : ''}
                                    onChange={e => {
                                        setDosageInstruction(e.target.value)
                                        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', dosageInstruction: e.target.value })
                                        clearError('dosageInstruction')
                                    }}
                                    value={dosageInstruction}
                                />
                                {errors.dosageInstruction && <div className='invalid-feedback d-block'>{errors.dosageInstruction}</div>}
                            </Col>

                            {/* Frequency */}
                            <Col md='4' className='mt-1'>
                                <Label>Frequency <span className='text-danger'>*</span></Label>
                                <Input
                                    placeholder="Frequency"
                                    type="number"
                                    className={errors.frequency ? 'is-invalid' : ''}
                                    onChange={e => {
                                        const value = e.target.value === '' ? '' : parseFloat(e.target.value, 10)
                                        setFrequency(value)
                                        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', frequency: value })
                                        clearError('frequency')
                                    }}
                                    value={frequency}
                                />
                                {errors.frequency && <div className='invalid-feedback d-block'>{errors.frequency}</div>}
                            </Col>
                            {/* Period */}
                            <Col md='4' className='mt-1'>
                                <Label>Period <span className='text-danger'>*</span></Label>
                                <Input
                                    placeholder="Period"
                                    type="number"
                                    className={errors.period ? 'is-invalid' : ''}
                                    onChange={e => {
                                        const value = e.target.value === '' ? '' : parseFloat(e.target.value, 10)
                                        setPeriod(value)
                                        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', period: value })
                                        clearError('period')
                                    }}
                                    value={period}
                                />
                                {errors.period && <div className='invalid-feedback d-block'>{errors.period}</div>}
                            </Col>
                            {/* Period Unit */}
                            <Col md='4' className='mt-1'>
                                <Label>Period Unit <span className='text-danger'>*</span></Label>
                                <Select
                                    className={`react-select ${errors.periodUnit ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    options={periodUnitOptions}
                                    isClearable={true}
                                    onChange={e => {
                                        setPeriodUnit(e)
                                        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', periodUnit: e?.value || null })
                                        clearError('periodUnit')
                                    }}
                                    value={periodUnit}
                                />
                                {errors.periodUnit && <div className='invalid-feedback d-block'>{errors.periodUnit}</div>}
                            </Col>

                            {/* Intent */}
                            <Col md='4' className='mt-1'>
                                <Label>Intent</Label>
                                <AsyncSelect
                                    isClearable={true}
                                    className={`react-select ${errors.intent ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'MedicationRequestIntent')}
                                    defaultOptions
                                    value={intent}
                                    onChange={(selectedOption) => {
                                        handleSelectReference(setIntent, 'intent', selectedOption)
                                        clearError('intent')
                                    }}
                                />
                                {errors.intent && <div className='invalid-feedback d-block'>{errors.intent}</div>}
                            </Col>
                            {/* Priority */}
                            <Col md='4' className='mt-1'>
                                <Label>Priority</Label>
                                <AsyncSelect
                                    isClearable={true}
                                    className={`react-select ${errors.priority ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'RequestPriority')}
                                    defaultOptions
                                    value={priority}
                                    onChange={(selectedOption) => {
                                        handleSelectReference(setPriority, 'priority', selectedOption)
                                        clearError('priority')
                                    }}
                                />
                                {errors.priority && <div className='invalid-feedback d-block'>{errors.priority}</div>}
                            </Col>
                            {/* CourseOfTherapy */}
                            <Col md='4' className='mt-1'>
                                <Label>Course Of Therapy</Label>
                                <AsyncSelect
                                    isClearable={true}
                                    className={`react-select ${errors.courseOfTherapy ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'CourseOfTherapyType')}
                                    defaultOptions
                                    value={courseOfTherapy}
                                    onChange={(selectedOption) => {
                                        handleSelectReference(setCourseOfTherapy, 'courseOfTherapy', selectedOption)
                                        clearError('courseOfTherapy')
                                    }}
                                />
                                {errors.courseOfTherapy && <div className='invalid-feedback d-block'>{errors.courseOfTherapy}</div>}
                            </Col>

                            {/* AdditionalInstruction */}
                            <Col md='4' className='mt-1'>
                                <Label>Additional Instruction</Label>
                                <AsyncSelect
                                    isClearable={true}
                                    className={`react-select ${errors.additionalInstruction ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'ICD-9')}
                                    defaultOptions
                                    value={additionalInstruction}
                                    onChange={(selectedOption) => {
                                        handleSelectReference(setAdditionalInstruction, 'additionalInstruction', selectedOption)
                                        clearError('additionalInstruction')
                                    }}
                                />
                                {errors.additionalInstruction && <div className='invalid-feedback d-block'>{errors.additionalInstruction}</div>}
                            </Col>
                            {/* Site */}
                            <Col md='4' className='mt-1'>
                                <Label>Site</Label>
                                <AsyncSelect
                                    isClearable={true}
                                    className={`react-select ${errors.site ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'ICD-9')}
                                    defaultOptions
                                    value={site}
                                    onChange={(selectedOption) => {
                                        handleSelectReference(setSite, 'site', selectedOption)
                                        clearError('site')
                                    }}
                                />
                                {errors.site && <div className='invalid-feedback d-block'>{errors.site}</div>}
                            </Col>
                            {/* Route */}
                            <Col md='4' className='mt-1'>
                                <Label>Route</Label>
                                <AsyncSelect
                                    isClearable={true}
                                    className={`react-select ${errors.route ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'Route')}
                                    defaultOptions
                                    value={route}
                                    onChange={(selectedOption) => {
                                        handleSelectReference(setRoute, 'route', selectedOption)
                                        clearError('route')
                                    }}
                                />
                                {errors.route && <div className='invalid-feedback d-block'>{errors.route}</div>}
                            </Col>
                            {/* Method */}
                            <Col md='4' className='mt-1'>
                                <Label>Method</Label>
                                <AsyncSelect
                                    isClearable={true}
                                    className={`react-select ${errors.method ? 'is-invalid' : ''}`}
                                    classNamePrefix='select'
                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'Method')}
                                    defaultOptions
                                    value={method}
                                    onChange={(selectedOption) => {
                                        handleSelectReference(setMethod, 'method', selectedOption)
                                        clearError('method')
                                    }}
                                />
                                {errors.method && <div className='invalid-feedback d-block'>{errors.method}</div>}
                            </Col>

                            {/* Notes */}
                            <Col md='8' className='mt-1'>
                                <Label>Notes</Label>
                                <Input type="textarea" rows="3"
                                    onChange={e => {
                                        setNotes(e.target.value)
                                        dispatch({ type: 'UPDATE_MEDICINE_DATA_FORM', notes: e.target.value })
                                    }}
                                    value={notes}
                                />
                            </Col>
                        </Row>
                    </TabPane>
                    <TabPane tabId='2'>
                        <Row>
                            {/* REASONS - Repeater */}
                            <Col md='12' className='mt-1'>
                                <Repeater count={reasons.length}>
                                    {index => (
                                        <Row key={`reason-${index}`}>
                                            <Col md='6' className='mt-1'>
                                                <Label>Note</Label>
                                                <Input type='textarea' rows='2'
                                                    className={errors[`reason_${index}_note`] ? 'is-invalid' : ''}
                                                    onChange={e => {
                                                        updateReasonField(index, 'note', e.target.value)
                                                        clearError(`reason_${index}_note`)
                                                    }}
                                                    value={reasons[index]?.note || ''}
                                                />
                                                {errors[`reason_${index}_note`] && <div className='invalid-feedback d-block'>{errors[`reason_${index}_note`]}</div>}
                                            </Col>
                                            <Col md='5' className='mt-1'>
                                                <Label>Reason Reference</Label>
                                                <AsyncSelect
                                                    isClearable={true}
                                                    className={`react-select ${errors[`reason_${index}_ref`] ? 'is-invalid' : ''}`}
                                                    classNamePrefix='select'
                                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'ICD-10')}
                                                    defaultOptions
                                                    onChange={(selectedOption) => {
                                                        updateReasonField(index, 'reasonReference', selectedOption ? { id: selectedOption.value, name: selectedOption.name, code: selectedOption.code } : null)
                                                        clearError(`reason_${index}_ref`)
                                                    }}
                                                    value={formatReferenceOption(reasons[index]?.reasonReference)}
                                                />
                                                {errors[`reason_${index}_ref`] && <div className='invalid-feedback d-block'>{errors[`reason_${index}_ref`]}</div>}
                                            </Col>
                                            <Col md='1' className='mt-1 d-flex'>
                                                <Button.Ripple className='btn-icon' color='flat-danger' onClick={() => removeReason(index)}>
                                                    <X size={16} />
                                                </Button.Ripple>
                                            </Col>
                                        </Row>
                                    )}
                                </Repeater>
                                <div className='mt-1'>
                                    <Button.Ripple className='btn-icon' color='primary' onClick={addReason}>
                                        <Plus size={16} />
                                    </Button.Ripple>
                                </div>
                            </Col>
                        </Row>
                    </TabPane>
                    <TabPane tabId='3'>
                        <Row>
                            {/* INGREDIENTS - Repeater */}
                            <Col md='12' className='mt-1'>
                                <Repeater count={ingredients.length}>
                                    {index => (
                                        <Row key={`ingredient-${index}`}>
                                            <Col md='6' className='mt-1'>
                                                <Label>Note</Label>
                                                <Input type='textarea' rows='2'
                                                    onChange={e => updateIngredientField(index, 'note', e.target.value)}
                                                    value={ingredients[index]?.note || ''}
                                                />
                                            </Col>
                                            <Col md='5' className='mt-1'>
                                                <Label>Ingredient Reference</Label>
                                                <AsyncSelect
                                                    isClearable={true}
                                                    className={`react-select ${errors[`ingredient_${index}_ingredientRef`] ? 'is-invalid' : ''}`}
                                                    classNamePrefix='select'
                                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'ICD-9')}
                                                    defaultOptions
                                                    onChange={(selectedOption) => {
                                                        updateIngredientField(index, 'ingredientReference', selectedOption ? { id: selectedOption.value, name: selectedOption.name, code: selectedOption.code } : null)
                                                        clearError(`ingredient_${index}_ingredientRef`)
                                                    }}
                                                    value={formatReferenceOption(ingredients[index]?.ingredientReference)}
                                                />
                                                {errors[`ingredient_${index}_ingredientRef`] && <div className='invalid-feedback d-block'>{errors[`ingredient_${index}_ingredientRef`]}</div>}
                                            </Col>
                                            <Col md='1' className='mt-1 d-flex'>
                                                <Button.Ripple className='btn-icon' color='flat-danger' onClick={() => removeIngredient(index)}>
                                                    <X size={16} />
                                                </Button.Ripple>
                                            </Col>
                                            <Col md='3' className='mt-1'>
                                                <Label>Numerator Value</Label>
                                                <Input
                                                    type="number"
                                                    className={errors[`ingredient_${index}_numeratorValue`] ? 'is-invalid' : ''}
                                                    onChange={e => {
                                                        const value = e.target.value === '' ? '' : parseFloat(e.target.value, 10)
                                                        updateIngredientField(index, 'numeratorValue', value)
                                                        clearError(`ingredient_${index}_numeratorValue`)
                                                    }}
                                                    value={ingredients[index]?.numeratorValue || ''}
                                                />
                                                {errors[`ingredient_${index}_numeratorValue`] && <div className='invalid-feedback d-block'>{errors[`ingredient_${index}_numeratorValue`]}</div>}
                                            </Col>
                                            <Col md='3' className='mt-1'>
                                                <Label>Numerator Reference</Label>
                                                <AsyncSelect
                                                    isClearable={true}
                                                    className={`react-select ${errors[`ingredient_${index}_numeratorRef`] ? 'is-invalid' : ''}`}
                                                    classNamePrefix='select'
                                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'UCUM')}
                                                    defaultOptions
                                                    onChange={(selectedOption) => {
                                                        updateIngredientField(index, 'numeratorReference', selectedOption ? { id: selectedOption.value, name: selectedOption.name, code: selectedOption.code } : null)
                                                        clearError(`ingredient_${index}_numeratorRef`)
                                                    }}
                                                    value={formatReferenceOption(ingredients[index]?.numeratorReference)}
                                                    menuPlacement="top"
                                                />
                                                {errors[`ingredient_${index}_numeratorRef`] && <div className='invalid-feedback d-block'>{errors[`ingredient_${index}_numeratorRef`]}</div>}
                                            </Col>
                                            <Col md='3' className='mt-1'>
                                                <Label>Denominator Value</Label>
                                                <Input
                                                    type="number"
                                                    className={errors[`ingredient_${index}_denominatorValue`] ? 'is-invalid' : ''}
                                                    onChange={e => {
                                                        const value = e.target.value === '' ? '' : parseFloat(e.target.value, 10)
                                                        updateIngredientField(index, 'denominatorValue', value)
                                                        clearError(`ingredient_${index}_denominatorValue`)
                                                    }}
                                                    value={ingredients[index]?.denominatorValue || ''}
                                                />
                                                {errors[`ingredient_${index}_denominatorValue`] && <div className='invalid-feedback d-block'>{errors[`ingredient_${index}_denominatorValue`]}</div>}
                                            </Col>
                                            <Col md='3' className='mt-1'>
                                                <Label>Denominator Reference</Label>
                                                <AsyncSelect
                                                    isClearable={true}
                                                    className={`react-select ${errors[`ingredient_${index}_denominatorRef`] ? 'is-invalid' : ''}`}
                                                    classNamePrefix='select'
                                                    loadOptions={(inputValue, callback) => loadGenericReferenceOptions(inputValue, callback, 'OrderableDrugForm')}
                                                    defaultOptions
                                                    onChange={(selectedOption) => {
                                                        updateIngredientField(index, 'denominatorReference', selectedOption ? { id: selectedOption.value, name: selectedOption.name, code: selectedOption.code } : null)
                                                        clearError(`ingredient_${index}_denominatorRef`)
                                                    }}
                                                    value={formatReferenceOption(ingredients[index]?.denominatorReference)}
                                                    menuPlacement="top"
                                                />
                                                {errors[`ingredient_${index}_denominatorRef`] && <div className='invalid-feedback d-block'>{errors[`ingredient_${index}_denominatorRef`]}</div>}
                                            </Col>
                                        </Row>
                                    )}
                                </Repeater>
                                <div className='mt-1'>
                                    <Button.Ripple className='btn-icon' color='primary' onClick={addIngredient}>
                                        <Plus size={16} />
                                    </Button.Ripple>
                                </div>
                            </Col>
                        </Row>
                    </TabPane>
                </TabContent>
            </CardBody>
        </Card>
    )
})

export default MedicineForm