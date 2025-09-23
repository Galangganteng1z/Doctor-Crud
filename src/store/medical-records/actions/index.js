import axios from 'axios'

// ** Get table Data
export const getData = params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records`, {
            params,
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'GET_DATA_MEDICAL_RECORD',
                allData: response.data.data.data,
                data: response.data.data.data,
                totalPages: response.data.data.totalPages,                
                params
            })
        })
    }
}

export const deleteData = ({ medicalRecordEncounterUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.delete(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}`, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'DELETE_DATA_MEDICAL_RECORD',
                notifyDelete: medicalRecordEncounterUUID
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_DELETE_DATA_MEDICAL_RECORD',
                notifyFailedDelete: medicalRecordEncounterUUID
            })
        })
    }
}

export const createData = data => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_ADD_MEDICAL_RECORD',
                newlyAddedMedicalRecord: response.data.data
            })

            return response.data
        }).catch(error => {            
            dispatch({
                type: 'FAILED_ADD_MEDICAL_RECORD',
                notifyFailedAdd: true
            })
        })
    }
}

export const createDataWithNewPatient = data => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/new-patient`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_ADD_MEDICAL_RECORD',
                newlyAddedMedicalRecord: response.data.data
            })

            return response.data
        }).catch(error => {              
            dispatch({
                type: 'FAILED_ADD_MEDICAL_RECORD',
                notifyFailedAdd: true,
                failedMessage: error?.response?.data?.message
            })
        })
    }
}

export const getDetailMedicalRecordUnit = ({ medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    
    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medical-record-unit/${medicalRecordEncounterUnitUUID}`, {
            headers: {
                Authorization: authToken
            }
        }).then(response => {  
            console.log('GET_DETAIL_MEDICAL_RECORD_UNIT_DATA')          
            console.log(response)
            console.log(response.data.data)
            dispatch({
                type: 'GET_DETAIL_MEDICAL_RECORD_UNIT_DATA',
                medicalRecordUnitData: response.data.data
            })
        })
    }
}

export const getDetailMedicalRecord = ({ medicalRecordEncounterUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    
    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}`, {
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'GET_DETAIL_MEDICAL_RECORD_ENCOUNTER_DATA',
                medicalRecordEncounterData: response.data.data
            })
        })
    }
}

export const createNewCPPT = data => {       
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/cppt`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_ADD_NEW_CPPT',
                notifySuccessAddCPPT: true,
                newlyAddedCPPT: response.data.data
            })

            return response.data
        }).catch(error => {              
            dispatch({
                type: 'FAILED_ADD_NEW_CPPT',
                notifyFailedAddCPPT: true,
                failedMessageAddCPPT: error?.response?.data?.message
            })
        })
    }
}

export const createNewTreatment = ({ medicalRecordEncounterUUID, data }) => {       
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/treatments`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_ADD_NEW_TREATMENT',
                notifySuccessAddTreatment: true,
                newlyAddedTreatment: response.data.data
            })

            return response.data
        }).catch(error => {              
            dispatch({
                type: 'FAILED_ADD_NEW_TREATMENT',
                notifyFailedAddTreatment: true,
                failedMessageAddTreatment: error?.response?.data?.message
            })
        })
    }
}

export const getDetailTreatment = ({  medicalRecordEncounterUUID, encounterTreatmentUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/treatments/${encounterTreatmentUUID}`, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {   
            console.log('getDetailTreatment response.data.data')         
            console.log(response.data.data)
            dispatch({
                type: 'GET_DETAIL_DATA_TREATMENT',
                currentTreatment: response.data.data
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_GET_DETAIL_DATA_TREATMENT'
            })
        })
    }
}

export const getDataCPPTs = ({ medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID, page, limit, q, startDate, endDate, facility }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medical-record-unit/${medicalRecordEncounterUnitUUID}/cppts`, {            
            params: {
                page, 
                limit, 
                q,
                startDate, 
                endDate,
                facility
            },
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'GET_DATA_CPPTs',
                allData: response.data.data.data,
                data: response.data.data.data,
                totalPages: response.data.data.totalPages,                
                params: {
                    page, 
                    limit, 
                    q,
                    startDate, 
                    endDate 
                }
            })
        })
    }
}

export const deleteDataCPPT = ({  medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID, medicalRecordEncounterUnitCPPTUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.delete(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medical-record-unit/${medicalRecordEncounterUnitUUID}/cppt/${medicalRecordEncounterUnitCPPTUUID}`, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'DELETE_DATA_CPPT',
                notifyDeleteCPPT: medicalRecordEncounterUUID
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_DELETE_DATA_CPPT',
                notifyFailedDeleteCPPT: medicalRecordEncounterUUID
            })
        })
    }
}

export const getDetailCPPT = ({  medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID, medicalRecordEncounterUnitCPPTUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medical-record-unit/${medicalRecordEncounterUnitUUID}/cppt/${medicalRecordEncounterUnitCPPTUUID}`, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {   
            console.log('response.data.data')         
            console.log(response.data.data)
            dispatch({
                type: 'GET_DETAIL_DATA_CPPT',
                currentCPPT: response.data.data
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_GET_DETAIL_DATA_CPPT'                
            })
        })
    }
}

export const updateDataCPPT = ({  medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID, medicalRecordEncounterUnitCPPTUUID, data }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.put(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medical-record-unit/${medicalRecordEncounterUnitUUID}/cppt/${medicalRecordEncounterUnitCPPTUUID}`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {     
            console.log('UPDATE_DATA_CPPT on Action')       
            dispatch({
                type: 'UPDATE_DATA_CPPT',
                notifyUpdateCPPT: medicalRecordEncounterUUID
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_UPDATE_DATA_CPPT',
                notifyFailedUpdateCPPT: medicalRecordEncounterUUID
            })
        })
    }
}

export const updateMedicalRecordUnit = ({  medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID, data }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.put(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medical-record-unit/${medicalRecordEncounterUnitUUID}`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {  
            console.log(response.data.data)               
            dispatch({
                type: 'UPDATE_DATA_MEDICAL_RECORD_UNIT',
                notifyUpdateMedicalRecordUnit: medicalRecordEncounterUnitUUID,
                medicalRecordUnitData: response.data.data
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_UPDATE_DATA_MEDICAL_RECORD_UNIT',
                notifyFailedUpdateMedicalRecordUnit: medicalRecordEncounterUnitUUID
            })
        })
    }
}

export const getMedicalRecordHistories = ({ medicalRecordEncounterUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/histories`, {
            params: {
                sort: 'ASC'
            },
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            console.log('GET_MEDICAL_RECORD_HISTORIES')
            console.log(response.data.data)
            dispatch({
                type: 'GET_MEDICAL_RECORD_HISTORIES',
                medicalRecordHistories: response.data.data.items
            })
        })
    }
}

export const transfer = ({  medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID, data }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medical-record-unit/${medicalRecordEncounterUnitUUID}/transfer`, data, {                       
            headers: {
                Authorization: authToken
            }
        }).then(response => {  
            console.log('tramsfer')               
            console.log(response.data.data)
            dispatch({
                type: 'TRANSFER_TO_NEW_UNIT',
                notifyTransferToNewUnit: medicalRecordEncounterUUID,
                newMedicalRecordEncounterUUID: response.data.data.medicalRecordEncounterUUID,
                newMedicalRecordEncounterUnitUUID: response.data.data.medicalRecordEncounterUnitUUID
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_TRANSFER_TO_NEW_UNIT',
                notifyFailedTransferToNewUnit: medicalRecordEncounterUUID
            })
        })
    }
}


export const finishMedicalRecord = ({  medicalRecordEncounterUUID, data }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/finish`, data, {                       
            headers: {
                Authorization: authToken
            }
        }).then(response => {                              
            dispatch({
                type: 'FINISH_MEDICAL_RECORD',
                notifyFinishMedicalRecord: medicalRecordEncounterUUID                
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_FINISH_MEDICAL_RECORD',
                notifyFailedFinishMedicalRecord: medicalRecordEncounterUUID
            })
        })
    }
}


export const updateDataTreatment = ({ medicalRecordEncounterUUID, medicalRecordTreatmentUUID, data }) => {       
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.put(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/treatments/${medicalRecordTreatmentUUID}`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_UPDATE_TREATMENT',
                notifySuccessUpdateTreatment: true                
            })

            return response.data
        }).catch(error => {              
            dispatch({
                type: 'FAILED_UPDATE_TREATMENT',
                notifyFailedUpdateTreatment: true,
                failedMessageUpdateTreatment: error?.response?.data?.message
            })
        })
    }
}


export const createNewMedicine = ({ medicalRecordEncounterUUID, data }) => {       
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medicines`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_ADD_NEW_MEDICINE',
                notifySuccessAddMedicine: true,
                newlyAddedMedicine: response.data.data
            })

            return response.data
        }).catch(error => {              
            dispatch({
                type: 'FAILED_ADD_NEW_MEDICINE',
                notifyFailedAddMedicine: true,
                failedMessageAddMedicine: error?.response?.data?.message
            })
        })
    }
}
