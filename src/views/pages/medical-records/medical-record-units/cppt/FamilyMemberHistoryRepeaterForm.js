import { useState, useEffect } from 'react'
import { X, Plus } from 'react-feather'
import { Form, Label, Row, Col, Button, FormGroup, CustomInput } from 'reactstrap'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import Repeater from '@components/repeater'
import Select from 'react-select'
import { v4 as uuidv4 } from 'uuid'
import Textarea from './textarea'
import { useDispatch } from 'react-redux'
import { store } from '@src/redux/storeConfig/store.js'

const FamilyMemberHistoryForm = () => {
    const dispatch = useDispatch()    

    const relationOptions = [
        { value: 'father', label: 'Father' },
        { value: 'mother', label: 'Mother' },
        { value: 'grand-father', label: 'Grandfather' },
        { value: 'grand-mother', label: 'Grandmother' },
        { value: 'other', label: 'Other' }
    ]   

    const familyMemberHistoriesCPPT = store.getState().medicalRecords.currentCPPT?.familyMemberHistories
  
    const [familyMemberHistories, setFamilyMemberHistory] = useState(familyMemberHistoriesCPPT || [])

    const increaseCount = () => {
        setFamilyMemberHistory(prev => [
        ...prev,
        { id: uuidv4(), relation: relationOptions[0].value, note: '', isDeceased: false, isContributeToDeath: false  }
        ])
    }    

    const deleteForm = (id) => {
        setFamilyMemberHistory(prev => prev.filter(c => c.id !== id))
    }  

    useEffect(() => {
        if (familyMemberHistories && familyMemberHistories.length > 0) {
            console.log('familyMemberHistories')
            console.log(familyMemberHistories)

            dispatch({ type: 'UPDATE_CPPT_DATA_FORM', familyMemberHistories })
        }
    }, [familyMemberHistories])

    return <>
        <Repeater count={familyMemberHistories.length}>
            {i => {
                const cond = familyMemberHistories[i]
                return (
                <Form key={cond.id}>
                    <Row>
                    <Col md={4}>                                                   
                        <FormGroup>
                            <Label>Relation</Label>
                            <Select                                
                                className='react-select'
                                classNamePrefix='select'
                                defaultValue={relationOptions[0]}
                                options={relationOptions}
                                isClearable={false}
                                menuPortalTarget={document.body} // 👈 key part
                                styles={{
                                    menuPortal: base => ({ ...base, zIndex: 9999 }) // make sure it's above
                                }}
                                onChange={e => {
                                    console.log('UPDATE RELATION')
                                    const updated = [...familyMemberHistories]
                                    updated[i].relation = e?.value
                                    setFamilyMemberHistory(updated)
                                }}
                                value={relationOptions.find(opt => opt.value === cond.relation)}
                            />
                        </FormGroup> 
                        <CustomInput 
                            className='mb-1' 
                            inline 
                            type='checkbox' 
                            id={`passedAway-${cond.id}`} // 👈 unique ID
                            label='Passed Away' 
                            checked={cond.isDeceased} 
                            onChange={e => {
                                const updated = [...familyMemberHistories]
                                updated[i].isDeceased = e.target.checked
                                setFamilyMemberHistory(updated)
                            }}
                        />

                        <CustomInput 
                            inline 
                            type='checkbox' 
                            id={`contributeToDeath-${cond.id}`} // 👈 unique ID
                            label='Contribute to Death' 
                            checked={cond.isContributeToDeath} 
                            onChange={e => {
                                const updated = [...familyMemberHistories]
                                updated[i].isContributeToDeath = e.target.checked
                                setFamilyMemberHistory(updated)
                            }}
                        />
                    </Col>  
                    <Col md={7}>
                        <Textarea
                            label='Note'
                            placeholder='note' 
                            id={`note-${cond.id}`} 
                            maxLength={200}
                            onChange={e => {
                                const updated = [...familyMemberHistories]
                                updated[i].note = e.target.value
                                setFamilyMemberHistory(updated)
                            }}
                            defaultValue={cond.note}
                        />
                    </Col>                                                   
                    <Col md={1} className="d-flex align-items-center justify-content-center">
                        <Button.Ripple className='btn-icon' color='flat-danger' onClick={() => deleteForm(cond.id)} >
                        <X size={14} />                              
                        </Button.Ripple>
                    </Col>
                    <Col sm={12}>
                        <hr />
                    </Col>
                    </Row>
                </Form>
                )
            }                        
            }
        </Repeater>
        <Button.Ripple className='btn-icon' color='primary' size='sm' onClick={increaseCount}>
            <Plus size={14} />
            <span className='align-middle ml-25'>Add New</span>
        </Button.Ripple>
    </>
}

export default FamilyMemberHistoryForm