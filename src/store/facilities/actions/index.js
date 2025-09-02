import axios from 'axios'
import useJwt from '@src/auth/jwt/useJwt'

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
               
            console.log('NEW_FACILITY')
            console.log(response.data.data)
            
            localStorage.setItem(config.storageTokenKeyName, response.data.data.accessToken)
            localStorage.setItem(config.storageRefreshTokenKeyName, response.data.data.refreshToken)


            dispatch({
                type: 'SUCCESS_NEW_FACILITY',
                data: response.data.data               
            })
        
            return list // ✅ returning makes dispatch(...) resolve with this
        } catch (error) {
            // ** A more advanced implementation would handle the error case
            console.log(error)
            dispatch({
                type: 'FAILED_NEW_FACILITY' 
            })
        }
    }
}
