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