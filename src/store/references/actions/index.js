import axios from 'axios'

// ** Get table Data
export const getData = async params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    try {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/reference/options`, {
            params,
            headers: { Authorization: authToken }
        })
      
        return  response.data.data
    } catch (err) {
        return null
    }
}