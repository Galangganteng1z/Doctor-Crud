import axios from 'axios'
import useJwt from '@src/auth/jwt/useJwt'
import { handleLogin } from '@store/actions/auth'
const config = useJwt.jwtConfig

// ** Get table Data
export const createNewFacility = data => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => { 
        try {                      
            const response = await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/facilities/new`, data, {                
                headers: { Authorization: authToken }
            })                                       
            
            localStorage.setItem(config.storageTokenKeyName, response.data.data.accessToken)
            localStorage.setItem(config.storageRefreshTokenKeyName, response.data.data.refreshToken)

            dispatch({
                type: 'SUCCESS_NEW_FACILITY',
                data: response.data.data               
            })
            
            // Handle Login
            const dataPass = {              
                accessToken: response.data.data.accessToken,
                refreshToken: response.data.data.refreshToken,
                name: response.data.data.userName,
                email: response.data.data.userEmail,
                picture: response.data.data.useePicture
            }
            const handleData = handleLogin(dataPass)      
            dispatch(handleData)
        
            
        } catch (error) {
            // ** A more advanced implementation would handle the error case
            console.log(error)
            dispatch({
                type: 'FAILED_NEW_FACILITY' 
            })
        }
    }
}


// ** Get table Data
export const getDataFacilityType = async params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    try {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/facility-types`, {
            params,
            headers: { Authorization: authToken }
        })
        
        return response.data.data.data
    } catch (error) {
        // ** A more advanced implementation would handle the error case
        console.log(error)
        throw error // Re-throw the error for the caller to handle
    }
}

export const getDataDetail = ({ facilityUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => { 
        try {                      
            const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/facilities/${facilityUUID}`, {               
                headers: { Authorization: authToken }
            })                                                                                
            dispatch({
                type: 'GET_DETAIL_FACILITY',
                facilityData: response.data.data
            })
        
            return response.data.data // ✅ returning makes dispatch(...) resolve with this
        } catch (error) {
            // ** A more advanced implementation would handle the error case            
            dispatch({
                type: 'FAILED_DETAIL_FACILITY'
            })
        }
    }
}

export const updateDataFacility = ({ facilityUUID, data }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => { 
        try {                      
            const response = await axios.put(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/facilities/${facilityUUID}`, data, {               
                headers: { Authorization: authToken }
            })                                                                                
            dispatch({
                type: 'SUCCESS_UPDATE_FACILITY'                
            })
        
            return response.data.data // ✅ returning makes dispatch(...) resolve with this
        } catch (error) {
            // ** A more advanced implementation would handle the error case            
            dispatch({
                type: 'FAILED_UPDATE_FACILITY'
            })
        }
    }
}
