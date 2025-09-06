import axios from 'axios'

// ** Get table Data
export const getData = ({ facilityUUID, params }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/member/facility/${facilityUUID}`, {
            params,
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'GET_DATA_MEMBERS',
                allData: response.data.data.data,
                data: response.data.data.data,
                totalPages: response.data.data.totalPages,                
                params
            })
        })
    }
}

export const inviteMember = data => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/member/invitations/send`, data, {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_INVITE_MEMBER'
            })

            return response.data
        }).catch(error => {            
            dispatch({
                type: 'FAILED_INVITE_MEMBER'
            })
        })
    }
}

export const resendInviteMember = ({ invitationUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/member/invitations/${invitationUUID}/resend`,  {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_RESEND_INVITE_MEMBER'
            })

            return response.data
        }).catch(error => {            
            dispatch({
                type: 'FAILED_RESEND_INVITE_MEMBER'
            })
        })
    }
}

export const deleteInviteMember = ({ invitationUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.delete(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/member/invitations/${invitationUUID}`,  {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_DELETE_INVITE_MEMBER'
            })

            return response.data
        }).catch(error => {            
            dispatch({
                type: 'FAILED_DELETE_INVITE_MEMBER'
            })
        })
    }
}

export const deleteMember = ({ memberUUID, facilityUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.delete(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/member/${memberUUID}/facility/${facilityUUID}`,  {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_DELETE_MEMBER'
            })

            return response.data
        }).catch(error => {            
            dispatch({
                type: 'FAILED_DELETE_MEMBER'
            })
        })
    }
}