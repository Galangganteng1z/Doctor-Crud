import axios from 'axios'

const API_HOST = process.env.REACT_APP_API_BASE_URL || 'https://api-dev-clinico.bali-nesia.com'
const API_PATH = '/api/v1/treatments'
const API_BASE = `${API_HOST}${API_PATH}`

// Action Types
export const TREATMENT_ACTIONS = {
  // Fetch treatments
  FETCH_TREATMENTS_REQUEST: 'FETCH_TREATMENTS_REQUEST',
  FETCH_TREATMENTS_SUCCESS: 'FETCH_TREATMENTS_SUCCESS',
  FETCH_TREATMENTS_FAILURE: 'FETCH_TREATMENTS_FAILURE',
  
  // Fetch single treatment
  FETCH_TREATMENT_REQUEST: 'FETCH_TREATMENT_REQUEST',
  FETCH_TREATMENT_SUCCESS: 'FETCH_TREATMENT_SUCCESS',
  FETCH_TREATMENT_FAILURE: 'FETCH_TREATMENT_FAILURE',
  
  // Create treatment
  CREATE_TREATMENT_REQUEST: 'CREATE_TREATMENT_REQUEST',
  CREATE_TREATMENT_SUCCESS: 'CREATE_TREATMENT_SUCCESS',
  CREATE_TREATMENT_FAILURE: 'CREATE_TREATMENT_FAILURE',
  
  // Update treatment
  UPDATE_TREATMENT_REQUEST: 'UPDATE_TREATMENT_REQUEST',
  UPDATE_TREATMENT_SUCCESS: 'UPDATE_TREATMENT_SUCCESS',
  UPDATE_TREATMENT_FAILURE: 'UPDATE_TREATMENT_FAILURE',
  
  // Delete treatment
  DELETE_TREATMENT_REQUEST: 'DELETE_TREATMENT_REQUEST',
  DELETE_TREATMENT_SUCCESS: 'DELETE_TREATMENT_SUCCESS',
  DELETE_TREATMENT_FAILURE: 'DELETE_TREATMENT_FAILURE',
  
  // Clear errors
  CLEAR_TREATMENT_ERRORS: 'CLEAR_TREATMENT_ERRORS',
  
  // Clear success states
  CLEAR_TREATMENT_SUCCESS: 'CLEAR_TREATMENT_SUCCESS',
  
  // Reset state
  RESET_TREATMENT_STATE: 'RESET_TREATMENT_STATE'
}

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
  const headers = { 'Content-Type': 'application/json' }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  return headers
}

// Fetch treatments with pagination and search
export const fetchTreatments = (params = {}) => {
  return async (dispatch) => {
    dispatch({ type: TREATMENT_ACTIONS.FETCH_TREATMENTS_REQUEST })
    
    try {
      const { page = 1, limit = 10, search = '' } = params
      const offset = Math.max(0, (Number(page) - 1) * Number(limit))
      
      const queryParams = new URLSearchParams({
        limit: String(1000), // Get all data, we'll paginate on frontend
        offset: String(0)
      })
      
      // Only add search parameter if search term is not empty
      if (search && search.trim().length > 0) {
        // Try multiple common search parameter names
        queryParams.set('search', search.trim())
        queryParams.set('q', search.trim())
        queryParams.set('keyword', search.trim())
        queryParams.set('filter', search.trim())
      }
      
      const response = await axios.get(`${API_BASE}?${queryParams.toString()}`, {
        headers: getAuthHeaders()
      })
      
      const data = response.data
      console.log('Full API Response:', data)
      console.log('Query params sent:', queryParams.toString())
      
      // Try different possible response structures
      let treatments = []
      let total = 0
      
      if (data.data) {
        if (Array.isArray(data.data)) {
          treatments = data.data
        } else if (data.data.data && Array.isArray(data.data.data)) {
          treatments = data.data.data
        } else if (data.data.treatments && Array.isArray(data.data.treatments)) {
          treatments = data.data.treatments
        }
      } else if (Array.isArray(data)) {
        treatments = data
      }
      
      total = data.total || data?.data?.total || data?.data?.totalItems || data?.data?.count || treatments.length
      
      // Debug log to check search results
      console.log('=== SEARCH DEBUG ===')
      console.log('Search term:', search.trim())
      console.log('Limit requested:', limit)
      console.log('Page requested:', page)
      console.log('API URL:', `${API_BASE}?${queryParams.toString()}`)
      console.log('Raw response:', response.data)
      console.log('Parsed treatments:', treatments)
      console.log('Treatments count:', treatments.length)
      console.log('Total count:', total)
      console.log('Expected limit:', limit, 'Actual results:', treatments.length)
      console.log('===================')
      
      dispatch({
        type: TREATMENT_ACTIONS.FETCH_TREATMENTS_SUCCESS,
        payload: {
          treatments: Array.isArray(treatments) ? treatments : [],
          total: Number(total) || 0,
          page: Number(page),
          limit: Number(limit),
          search: search.trim()
        }
      })
    } catch (error) {
      dispatch({
        type: TREATMENT_ACTIONS.FETCH_TREATMENTS_FAILURE,
        payload: error.response?.data?.message || error.message || 'Failed to fetch treatments'
      })
    }
  }
}

// Fetch single treatment by ID
export const fetchTreatment = (id) => {
  return async (dispatch) => {
    dispatch({ type: TREATMENT_ACTIONS.FETCH_TREATMENT_REQUEST })
    
    try {
      const response = await axios.get(`${API_BASE}/${id}`, {
        headers: getAuthHeaders()
      })
      
      const data = response.data.data || response.data
      
      dispatch({
        type: TREATMENT_ACTIONS.FETCH_TREATMENT_SUCCESS,
        payload: data
      })
    } catch (error) {
      dispatch({
        type: TREATMENT_ACTIONS.FETCH_TREATMENT_FAILURE,
        payload: error.response?.data?.message || error.message || 'Failed to fetch treatment'
      })
    }
  }
}

// Create new treatment
export const createTreatment = (treatmentData) => {
  return async (dispatch) => {
    dispatch({ type: TREATMENT_ACTIONS.CREATE_TREATMENT_REQUEST })
    
    try {
      const payload = {
        name: treatmentData.treatmentName,
        treatmentName: treatmentData.treatmentName,
        unitPrice: Number(treatmentData.unitPrice || 0),
        sellingPrice: Number(treatmentData.sellingPrice || 0),
        notes: treatmentData.notes
      }
      
      const response = await axios.post(API_BASE, payload, {
        headers: getAuthHeaders()
      })
      
      const data = response.data.data || response.data
      
      dispatch({
        type: TREATMENT_ACTIONS.CREATE_TREATMENT_SUCCESS,
        payload: data
      })
    } catch (error) {
      dispatch({
        type: TREATMENT_ACTIONS.CREATE_TREATMENT_FAILURE,
        payload: error.response?.data?.message || error.message || 'Failed to create treatment'
      })
    }
  }
}

// Update existing treatment
export const updateTreatment = (id, treatmentData) => {
  return async (dispatch) => {
    dispatch({ type: TREATMENT_ACTIONS.UPDATE_TREATMENT_REQUEST })
    
    try {
      const payload = {
        name: treatmentData.treatmentName,
        treatmentName: treatmentData.treatmentName,
        unitPrice: Number(treatmentData.unitPrice || 0),
        sellingPrice: Number(treatmentData.sellingPrice || 0),
        notes: treatmentData.notes
      }
      
      const response = await axios.put(`${API_BASE}/${id}`, payload, {
        headers: getAuthHeaders()
      })
      
      const data = response.data.data || response.data
      
      dispatch({
        type: TREATMENT_ACTIONS.UPDATE_TREATMENT_SUCCESS,
        payload: data
      })
    } catch (error) {
      dispatch({
        type: TREATMENT_ACTIONS.UPDATE_TREATMENT_FAILURE,
        payload: error.response?.data?.message || error.message || 'Failed to update treatment'
      })
    }
  }
}

// Delete treatment
export const deleteTreatment = (id) => {
  return async (dispatch) => {
    dispatch({ type: TREATMENT_ACTIONS.DELETE_TREATMENT_REQUEST })
    
    try {
      await axios.delete(`${API_BASE}/${id}`, {
        headers: getAuthHeaders()
      })
      
      dispatch({
        type: TREATMENT_ACTIONS.DELETE_TREATMENT_SUCCESS,
        payload: id
      })
    } catch (error) {
      dispatch({
        type: TREATMENT_ACTIONS.DELETE_TREATMENT_FAILURE,
        payload: error.response?.data?.message || error.message || 'Failed to delete treatment'
      })
    }
  }
}

// Clear errors
export const clearTreatmentErrors = () => {
  return {
    type: TREATMENT_ACTIONS.CLEAR_TREATMENT_ERRORS
  }
}

// Clear success states
export const clearTreatmentSuccess = () => {
  return {
    type: TREATMENT_ACTIONS.CLEAR_TREATMENT_SUCCESS
  }
}

// Reset state
export const resetTreatmentState = () => {
  return {
    type: TREATMENT_ACTIONS.RESET_TREATMENT_STATE
  }
}

// ** Get table Data
export const getDataEncounterTreatments = ({ medicalRecordEncounterUUID, params }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/treatments`, {
            params,
            headers: {
                Authorization: authToken
            }
        }).then(response => {            
            dispatch({
                type: 'GET_DATA_ENCOUNTER_TREATMENTS',
                allData: response.data.data.data,
                data: response.data.data.data,
                totalPages: response.data.data.totalPages,                
                params
            })
        })
    }
}


export const deleteDataTreatment = ({ medicalRecordEncounterUUID, uuid }) => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    return async dispatch => {
        await axios.delete(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/medical-records/${medicalRecordEncounterUUID}/treatments/${uuid}`,  {            
            headers: {
                Authorization: authToken
            }
        }).then(response => {             
            dispatch({
                type: 'SUCCESS_DELETE_ENCOUNTER_TREATMENT'
            })

            return response.data
        }).catch(error => {            
            dispatch({
                type: 'FAILED_DELETE_ENCOUNTER_TREATMENT'
            })
        })
    }
}

export const getTreatments = async params => {        
    const accessToken = localStorage.getItem('accessToken')
    const authToken = `Bearer ${accessToken}`    

    try {
        const response = await axios.get(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/treatments`, {
            params,
            headers: { Authorization: authToken }
        })
      
        return  response.data.data
    } catch (err) {
        return null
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