import axios from 'axios'

// ** Get table Data
export const getData = params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/areas`, {
            params,
            headers: { Authorization: authToken }
        })
    
        const list = response.data.data.map(d => ({
            value: d.id,
            label: d.name,
            code: d.code            
        }))
    
        dispatch({
            type: 'GET_DATA_AREA',
            allData: list,
            data: response.data.data,            
            params
        })
    
        return list // ✅ returning makes dispatch(...) resolve with this
    }
}
