import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import Textarea from './textarea'
import { Col, Row, InputGroup, InputGroupAddon, Input, InputGroupText, FormGroup, Label } from 'reactstrap'
import Select from 'react-select'
import { useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
import { store } from '@src/redux/storeConfig/store.js'

const ObservationForm = () => {
    const dispatch = useDispatch() 

    const observationCPPT = store.getState().medicalRecords.currentCPPT?.observation
    
    const levelOfConsciousnessOptions = [
        { value: 'Mentally alert', label: 'Mentally alert' },
        { value: 'Response to voice', label: 'Response to voice' },
        { value: 'Response to pain', label: 'Response to pain' },
        { value: 'Unresponsive', label: 'Unresponsive' },
        { value: 'Acute confusion', label: 'Acute confusion' },
        { value: 'Delirium', label: 'Delirium' }
    ]   

    const [heartBeat, setHeartBeat] = useState(observationCPPT?.heartBeatPerMin || null)
    const [breath, setBreath] = useState(observationCPPT?.breathPerMin || '')
    const [bloodPressureSistole, setBloodPressureSistole] = useState(observationCPPT?.bloodPressureSistole || '')
    const [bloodPressureDiastole, setBloodPressureDiastole] = useState(observationCPPT?.bloodPressureDiastole || '')
    const [bodyTemperature, setBodyTemperature] = useState(observationCPPT?.bodyTemperature || '')
    const [levelOfConsciousness, setLevelOfConsciousness] = useState(levelOfConsciousnessOptions.find(option => option.value === observationCPPT?.levelOfConsciousness) || levelOfConsciousnessOptions[0])

    return <>
        <Row>
            <Col md='4'>
                <Label>Heart Beat</Label>
                <InputGroup className='mb-2'>
                    <Input placeholder="Heart Beat" 
                        type="number" 
                        onChange={e => {
                            setHeartBeat(parseInt(e.target.value, 10))
                            dispatch({ 
                                type: 'UPDATE_CPPT_DATA_FORM', 
                                observation: {
                                    heartBeatPerMin: parseInt(e.target.value, 10)
                                }
                            })   
                        }}
                        value={heartBeat}
                    />
                    <InputGroupAddon addonType='append'>
                    <InputGroupText>beats/min</InputGroupText>
                    </InputGroupAddon>
                </InputGroup>
            </Col>
            <Col md='4'>
                <Label>Breath</Label>
                <InputGroup className='mb-2'>
                    <Input placeholder="Breath" 
                        type="number" 
                        onChange={e => {
                            setBreath(parseInt(e.target.value, 10))
                            dispatch({ 
                                type: 'UPDATE_CPPT_DATA_FORM', 
                                observation: {
                                    breathPerMin:  parseInt(e.target.value, 10)
                                }
                            })   
                        }}
                        value={breath}
                    />
                    <InputGroupAddon addonType='append'>
                    <InputGroupText>breaths/min</InputGroupText>
                    </InputGroupAddon>
                </InputGroup>
            </Col>
            <Col md='4'>
                <Label>Blood Pressure Sistole</Label>
                <InputGroup className='mb-2'>
                    <Input placeholder="Blood Pressure Sistole" 
                        type="number" 
                        onChange={e => {
                            setBloodPressureSistole(parseInt(e.target.value, 10))
                            dispatch({ 
                                type: 'UPDATE_CPPT_DATA_FORM', 
                                observation: {
                                    bloodPressureSistole:  parseInt(e.target.value, 10)
                                }
                            })   
                        }}
                        value={bloodPressureSistole}
                    />
                    <InputGroupAddon addonType='append'>
                    <InputGroupText>mm[Hg]</InputGroupText>
                    </InputGroupAddon>
                </InputGroup>
            </Col>
            <Col md='4'>
                <Label>Blood Pressure Diastole</Label>
                <InputGroup className='mb-2'>
                    <Input placeholder="Blood Pressure Diastole" 
                        type="number" 
                        onChange={e => {
                            setBloodPressureDiastole(parseInt(e.target.value, 10))
                            dispatch({ 
                                type: 'UPDATE_CPPT_DATA_FORM', 
                                observation: {
                                    bloodPressureDiastole:  parseInt(e.target.value, 10)
                                }
                            })   
                        }}
                        value={bloodPressureDiastole}
                    />
                    <InputGroupAddon addonType='append'>
                    <InputGroupText>mm[Hg]</InputGroupText>
                    </InputGroupAddon>
                </InputGroup>
            </Col>
            <Col md='4'>
                <Label>Body Temperature</Label>
                <InputGroup className='mb-2'>
                    <Input placeholder="Body Temperature" 
                        type="number" 
                        onChange={e => {
                            setBodyTemperature(parseFloat(e.target.value))
                            dispatch({ 
                                type: 'UPDATE_CPPT_DATA_FORM', 
                                observation: {
                                    bodyTemperature: parseFloat(e.target.value)
                                }
                            })   
                        }}
                        value={bodyTemperature}
                    />
                    <InputGroupAddon addonType='append'>
                    <InputGroupText>Celcius</InputGroupText>
                    </InputGroupAddon>
                </InputGroup>
            </Col>
            <Col md='4'>
                <FormGroup>
                    <Label>Level of Consciousness</Label>
                    <Select                                
                        className='react-select'
                        classNamePrefix='select'
                        defaultValue={levelOfConsciousnessOptions[0]}
                        options={levelOfConsciousnessOptions}
                        isClearable={false}
                        onChange={option => {
                            setLevelOfConsciousness(levelOfConsciousnessOptions.find(opt => opt.value === option?.value))
                            dispatch({ 
                                type: 'UPDATE_CPPT_DATA_FORM', 
                                observation: {
                                    levelOfConsciousness: option?.value   // ✅ safe access
                                }
                            })   
                        }}
                        value={levelOfConsciousness}
                    />
                </FormGroup>         
            </Col>
        </Row>
        <Row>
            <Col>
                <hr></hr>
            </Col>
        </Row>
        <Row>
            <Col md='6'>
                <Textarea
                    label='Survey'
                    placeholder='survey' 
                    id={`survey`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ 
                            type: 'UPDATE_CPPT_DATA_FORM', 
                            observation: {
                                survey: e.target.value
                            }
                        })   
                    }}
                    defaultValue={observationCPPT?.survey}
                />
            </Col>
            <Col md='6'>
                <Textarea
                    label='Examination'
                    placeholder='examination' 
                    id={`examination`} 
                    maxLength={500}
                    onChange={e => {
                        dispatch({ 
                            type: 'UPDATE_CPPT_DATA_FORM', 
                            observation: {
                                examination: e.target.value
                            }
                        })   
                    }}
                    defaultValue={observationCPPT?.examination}
                />
            </Col>
        </Row>      
    </>
}

export default ObservationForm