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
        limit: String(limit),
        offset: String(offset)
      })
      
      if (search && search.trim()) {
        queryParams.set('search', search.trim())
        queryParams.append('q', search.trim())
        queryParams.append('keyword', search.trim())
      }
      
      const response = await axios.get(`${API_BASE}?${queryParams.toString()}`, {
        headers: getAuthHeaders()
      })
      
      const data = response.data
      const treatments = data.data || data?.data?.data || []
      const total = data.total || data?.data?.total || data?.data?.totalItems || 0
      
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

// Reset state
export const resetTreatmentState = () => {
  return {
    type: TREATMENT_ACTIONS.RESET_TREATMENT_STATE
  }
}
