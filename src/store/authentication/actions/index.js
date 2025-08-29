import axios from 'axios'

export const register = data => {        
    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/auth/registration`, data).then(response => {             
            dispatch({
                type: 'SUCCESS_REGISTER',
                registerData: response.data.data
            })

            return response.data
        }).catch(error => {                               
            dispatch({
                type: 'FAILED_REGISTER',
                notifyFailedRegister: true,
                failedRegisterMessage: error?.response?.data?.message
            })
        })
    }
}

export const resendOtp = data => {        
    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/auth/registration/otp/resend`, data).then(response => {             
            dispatch({
                type: 'SUCCESS_REGISTER_OTP_RESEND',
                registerData: response.data.data
            })

            return response.data
        }).catch(error => {                           
            dispatch({
                type: 'FAILED_REGISTER_OTP_RESEND'               
            })
        })
    }
}

export const verifyOtp = data => {        
    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/auth/registration/otp/verify`, data).then(response => {             
            dispatch({
                type: 'SUCCESS_REGISTER_OTP_VERIFY',
                userData: response.data.data
            })

            return response.data
        }).catch(error => {                           
            dispatch({
                type: 'FAILED_REGISTER_OTP_VERIFY'               
            })
        })
    }
}

export const forgotPassword = data => {        
    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/auth/forgot-password`, data).then(response => {             
            dispatch({
                type: 'SUCCESS_FORGOT_PASSWORD'            
            })

            return response.data
        }).catch(error => {                               
            dispatch({
                type: 'FAILED_FORGOT_PASSWORD'                
            })
        })
    }
}

export const resetPassword = data => {        
    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/auth/reset-password`, data).then(response => {             
            dispatch({
                type: 'SUCCESS_RESET_PASSWORD'            
            })

            return response.data
        }).catch(error => {                               
            dispatch({
                type: 'FAILED_RESET_PASSWORD'                
            })
        })
    }
}