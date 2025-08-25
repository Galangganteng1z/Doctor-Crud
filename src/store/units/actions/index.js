import axios from 'axios'

// ** Get table Data
export const getData = params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/units`, {
            params,
            headers: { Authorization: authToken }
        })
    
        const list = response.data.data.data.map(d => ({
            value: d.uuid,
            label: d.name,
            code: d.code,
            description: d.description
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


export const getDataDetail = ({ unitUUID }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => { 
        try {                      
            const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/units/${unitUUID}`, {               
                headers: { Authorization: authToken }
            })                                                                                
            dispatch({
                type: 'GET_SELECTED_DETAIL_UNIT',
                unitData: response.data.data
            })
        
            return response.data.data // ✅ returning makes dispatch(...) resolve with this
        } catch (error) {
            // ** A more advanced implementation would handle the error case            
            dispatch({
                type: 'RESET_SELECTED_DETAIL_UNIT'
            })
        }
    }
}
