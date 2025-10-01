import axios from 'axios'

// ** Get table Data
export const getData = params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctor`, {
            params,
            headers: { Authorization: authToken }
        })
    
        const list = response.data.data.data.map(d => ({
            value: d.uuid,
            label: d.name,
            sip: d.sip,
            nik: d.nik,
            phone: d.phone,
            imageUrl: d.imageUrl
        }))
    
        dispatch({
            type: 'GET_DATA',
            allData: list,
            data: response.data.data.data,
            totalPages: response.data.data.totalPages,
            params
        })
    
        return list // ✅ returning makes dispatch(...) resolve with this
    }
}

export const getDataOnly = async params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    try {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctor`, {
            params,
            headers: { Authorization: authToken }
        })
    
        const list = response.data.data.data.map(d => ({
            value: d.uuid,
            label: d.name,
            sip: d.sip,
            nik: d.nik,
            phone: d.phone,
            imageUrl: d.imageUrl
        }))
           
        return list // ✅ returning makes dispatch(...) resolve with this
    } catch (err) {
        return []
    }
}


export const getDataDetail = ({ doctorUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => { 
        try {                      
            const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctor/${doctorUUID}`, {               
                headers: { Authorization: authToken }
            })                                                                                
            dispatch({
                type: 'GET_SELECTED_DETAIL_DOCTOR',
                doctorData: response.data.data
            })
        
            return response.data.data // ✅ returning makes dispatch(...) resolve with this
        } catch (error) {
            // ** A more advanced implementation would handle the error case            
            dispatch({
                type: 'RESET_SELECTED_DETAIL_DOCTOR'
            })
        }
    }
}

// ** Create Doctor
export const createDoctor = (payload) => {
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`

    return async dispatch => {
        try {
            dispatch({ type: 'CREATE_DOCTOR_START' })
            
            const response = await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctor`, payload, {
                headers: { Authorization: authToken }
            })
            
            dispatch({
                type: 'CREATE_DOCTOR_SUCCESS',
                doctor: response.data.data
            })
            
            return { payload: response.data.data }
        } catch (error) {
            dispatch({
                type: 'CREATE_DOCTOR_FAILURE',
                error: error.response?.data?.message || error.message
            })
            return { error: { message: error.response?.data?.message || error.message } }
        }
    }
}

// ** Update Doctor
export const updateDoctor = ({ id, payload }) => {
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`

    return async dispatch => {
        try {
            dispatch({ type: 'UPDATE_DOCTOR_START' })
            
            const response = await axios.put(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctor/${id}`, payload, {
                headers: { Authorization: authToken }
            })
            
            dispatch({
                type: 'UPDATE_DOCTOR_SUCCESS',
                doctor: response.data.data
            })
            
            return { payload: response.data.data }
        } catch (error) {
            dispatch({
                type: 'UPDATE_DOCTOR_FAILURE',
                error: error.response?.data?.message || error.message
            })
            return { error: { message: error.response?.data?.message || error.message } }
        }
    }
}

// ** Upload Doctor Photo
export const uploadDoctorPhoto = ({ id, file }) => {
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`

    return async dispatch => {
        try {
            dispatch({ type: 'UPLOAD_DOCTOR_PHOTO_START' })
            
            const formData = new FormData()
            formData.append('photo', file)
            
            const response = await axios.post(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctor/${id}/photo`, formData, {
                headers: { 
                    Authorization: authToken,
                    'Content-Type': 'multipart/form-data'
                }
            })
            
            dispatch({
                type: 'UPLOAD_DOCTOR_PHOTO_SUCCESS',
                doctor: response.data.data
            })
            
            return { payload: response.data.data }
        } catch (error) {
            dispatch({
                type: 'UPLOAD_DOCTOR_PHOTO_FAILURE',
                error: error.response?.data?.message || error.message
            })
            return { error: { message: error.response?.data?.message || error.message } }
        }
    }
}

// ** Fetch Doctors (for DoctorList)
export const fetchDoctors = ({ page = 1, limit = 10, search = '' } = {}) => {
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`

    return async dispatch => {
        try {
            dispatch({ type: 'FETCH_DOCTORS_START' })
            
            const params = new URLSearchParams({ page: String(page), limit: String(limit) })
            if (search && search.trim()) params.set('search', search.trim())
            
            const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctor?${params.toString()}`, {
                headers: { Authorization: authToken }
            })
            
            dispatch({
                type: 'FETCH_DOCTORS_SUCCESS',
                items: response.data.data.data || response.data.data || [],
                total: response.data.data.totalPages || response.data.data.total || 0
            })
            
            return { payload: response.data.data }
        } catch (error) {
            dispatch({
                type: 'FETCH_DOCTORS_FAILURE',
                error: error.response?.data?.message || error.message
            })
            return { error: { message: error.response?.data?.message || error.message } }
        }
    }
}

// ** Delete Doctor
export const deleteDoctor = (id) => {
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`

    return async dispatch => {
        try {
            dispatch({ type: 'DELETE_DOCTOR_START' })
            
            const response = await axios.delete(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctor/${id}`, {
                headers: { Authorization: authToken }
            })
            
            dispatch({
                type: 'DELETE_DOCTOR_SUCCESS',
                id
            })
            
            return { payload: { id } }
        } catch (error) {
            dispatch({
                type: 'DELETE_DOCTOR_FAILURE',
                error: error.response?.data?.message || error.message
            })
            return { error: { message: error.response?.data?.message || error.message } }
        }
    }
}