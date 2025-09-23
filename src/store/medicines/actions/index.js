import axios from 'axios'

export const getDataEncounterMedicines = ({ medicalRecordEncounterUUID, params }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medicines`, {
            params,
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'GET_DATA_ENCOUNTER_MEDICINES',
                allData: response.data.data.data,
                data: response.data.data.data,
                totalPages: response.data.data.totalPages,                
                params
            })
        })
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


export const deleteDataMedicine = ({ medicalRecordEncounterUUID, uuid }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.delete(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medicines/${uuid}`,  {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_DELETE_ENCOUNTER_MEDICINE'
            })

            return response.data
        }).catch(error => {            
            dispatch({
                type: 'FAILED_DELETE_ENCOUNTER_MEDICINE'
            })
        })
    }
}


export const getDetailMedicine = ({  medicalRecordEncounterUUID, encounterMedicineUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/medicines/${encounterMedicineUUID}`, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {               
            dispatch({
                type: 'GET_DETAIL_DATA_MEDICINE',
                currentTreatment: response.data.data
            })
        }).catch(error => {            
            dispatch({
                type: 'FAILED_GET_DETAIL_DATA_MEDICINE'
            })
        })
    }
}
