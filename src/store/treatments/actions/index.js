import axios from 'axios'

// ** Get table Data
export const getDataEncounterTreatments = ({ medicalRecordEncounterUUID, params }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/treatments`, {
            params,
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'GET_DATA_ENCOUNTER_TREATMENTS',
                allData: response.data.data.data,
                data: response.data.data.data,
                totalPages: response.data.data.totalPages,                
                params
            })
        })
    }
}


export const deleteDataTreatment = ({ medicalRecordEncounterUUID, uuid }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.delete(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/treatments/${uuid}`,  {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_DELETE_ENCOUNTER_TREATMENT'
            })

            return response.data
        }).catch(error => {            
            dispatch({
                type: 'FAILED_DELETE_ENCOUNTER_TREATMENT'
            })
        })
    }
}

export const getTreatments = async params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    try {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/treatments`, {
            params,
            headers: { Authorization: authToken }
        })
      
        return  response.data.data
    } catch (err) {
        return null
    }
}

export const getMedicines = async params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    try {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medicines`, {
            params,
            headers: { Authorization: authToken }
        })
      
        return  response.data.data
    } catch (err) {
        return null
    }
}