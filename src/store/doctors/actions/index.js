import axios from 'axios'

// ** Get table Data
export const getData = params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/doctors`, {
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
