import axios from 'axios'
import {
  MEDICINE,
  MEDICINE_TYPE,
  DRUG_CLASSIFICATION,
  DOSAGE_FORM
} from '../actionTypes'

// ** Redux Action Creators
// ----------------------------

// Helper function to handle API requests
function apiRequest(dispatch, types, apiCall, params = {}) {
  const { request, success, failure } = types
  
  return apiCall(params)
    .then(function(response) {
      const payload = (response.data && response.data.data) || { data: [], total: 0 }
      
      dispatch({
        type: success,
        data: payload.data || [],
        total: payload.total || 0,
        params: params.params || {}
      })
      
      return { success: true, data: payload }
    })
    .catch(function(error) {
      const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Something went wrong'
      const errorData = (error.response && error.response.data) || error.message
      
      dispatch({ 
        type: failure, 
        error: errorMessage
      })
      
      return { success: false, error: errorData }
    })
}

// Medicine Actions
export function getMedicines(params = {}) {
  return function(dispatch) {
    dispatch({ type: MEDICINE.LIST_REQUEST })
    
    return axios.get('/api/v1/medicine', { params })
      .then(function(response) {
        const responseData = response.data.data || {}
        const data = responseData.data || []
        const total = responseData.total || 0
        const limit = responseData.limit || 10
        const offset = responseData.offset || 0
        const totalPages = responseData.totalPages || 1
        
        // Create params object without spread operator
        const paginationParams = Object.assign({}, params, {
          limit,
          offset,
          totalPages
        })
        
        // Dispatch success action
        dispatch({
          type: MEDICINE.LIST_SUCCESS,
          data,
          total,
          params: paginationParams
        })
        
        return { 
          success: true, 
          data: {
            data,
            total,
            limit,
            offset,
            totalPages
          }
        }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Something went wrong'
        
        // Dispatch error action
        dispatch({
          type: MEDICINE.LIST_FAILURE,
          error: errorMessage
        })
        
        return { 
          success: false, 
          error: errorMessage,
          errorData: error.response ? error.response.data : error
        }
      })
  }
}

export function createMedicine(data) {
  return apiRequest(
    null,
    {
      request: MEDICINE.CREATE_REQUEST,
      success: MEDICINE.CREATE_SUCCESS,
      failure: MEDICINE.CREATE_FAILURE
    },
    function() {
      return axios.post('/api/v1/medicine', data)
    }
  )
}

export function updateMedicine(uuid, data) {
  return apiRequest(
    null,
    {
      request: MEDICINE.UPDATE_REQUEST,
      success: MEDICINE.UPDATE_SUCCESS,
      failure: MEDICINE.UPDATE_FAILURE
    },
    function() {
      return axios.put(`/api/v1/medicine/detail/${uuid}`, data)
    }
  )
}

export function deleteMedicine(uuid) {
  return function(dispatch) {
    dispatch({ type: MEDICINE.DELETE_REQUEST })
    
    return axios.delete(`/api/v1/medicine/detail/${uuid}`)
      .then(function(response) {
        dispatch({
          type: MEDICINE.DELETE_SUCCESS,
          uuid
        })
        
        return { success: true }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to delete'
        
        dispatch({ 
          type: MEDICINE.DELETE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

// Medicine Type Actions
export function getMedicineTypes(params = {}) {
  return function(dispatch) {
    dispatch({ type: MEDICINE_TYPE.LIST_REQUEST })
    
    return axios.get('/api/v1/medicine/types', { params })
      .then(function(response) {
        const data = response.data.data || []
        
        dispatch({
          type: MEDICINE_TYPE.LIST_SUCCESS,
          data,
          total: data.length,
          params
        })
        
        return { success: true, data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Something went wrong'
        
        dispatch({ 
          type: MEDICINE_TYPE.LIST_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function createMedicineType(data) {
  return function(dispatch) {
    dispatch({ type: MEDICINE_TYPE.CREATE_REQUEST })
    
    return axios.post('/api/v1/medicine/types', data)
      .then(function(response) {
        dispatch({
          type: MEDICINE_TYPE.CREATE_SUCCESS,
          data: response.data.data
        })
        
        return { success: true, data: response.data.data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to create'
        
        dispatch({ 
          type: MEDICINE_TYPE.CREATE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function updateMedicineType(uuid, data) {
  return function(dispatch) {
    dispatch({ type: MEDICINE_TYPE.UPDATE_REQUEST })
    
    return axios.put(`/api/v1/medicine/types/${uuid}`, data)
      .then(function(response) {
        dispatch({
          type: MEDICINE_TYPE.UPDATE_SUCCESS,
          data: response.data.data
        })
        
        return { success: true, data: response.data.data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to update'
        
        dispatch({ 
          type: MEDICINE_TYPE.UPDATE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function deleteMedicineType(uuid) {
  return function(dispatch) {
    dispatch({ type: MEDICINE_TYPE.DELETE_REQUEST })
    
    return axios.delete(`/api/v1/medicine/types/${uuid}`)
      .then(function(response) {
        dispatch({
          type: MEDICINE_TYPE.DELETE_SUCCESS,
          uuid
        })
        
        return { success: true }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to delete'
        
        dispatch({ 
          type: MEDICINE_TYPE.DELETE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

// Drug Classification Actions
export function getDrugClassifications(params = {}) {
  return function(dispatch) {
    dispatch({ type: DRUG_CLASSIFICATION.LIST_REQUEST })
    
    return axios.get('/api/v1/medicine/classifications', { params })
      .then(function(response) {
        const data = response.data.data || []
        
        dispatch({
          type: DRUG_CLASSIFICATION.LIST_SUCCESS,
          data,
          total: data.length,
          params
        })
        
        return { success: true, data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Something went wrong'
        
        dispatch({ 
          type: DRUG_CLASSIFICATION.LIST_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function createDrugClassification(data) {
  return function(dispatch) {
    dispatch({ type: DRUG_CLASSIFICATION.CREATE_REQUEST })
    
    return axios.post('/api/v1/medicine/classifications', data)
      .then(function(response) {
        dispatch({
          type: DRUG_CLASSIFICATION.CREATE_SUCCESS,
          data: response.data.data
        })
        
        return { success: true, data: response.data.data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to create'
        
        dispatch({ 
          type: DRUG_CLASSIFICATION.CREATE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function updateDrugClassification(uuid, data) {
  return function(dispatch) {
    dispatch({ type: DRUG_CLASSIFICATION.UPDATE_REQUEST })
    
    return axios.put(`/api/v1/medicine/classifications/${uuid}`, data)
      .then(function(response) {
        dispatch({
          type: DRUG_CLASSIFICATION.UPDATE_SUCCESS,
          data: response.data.data
        })
        
        return { success: true, data: response.data.data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to update'
        
        dispatch({ 
          type: DRUG_CLASSIFICATION.UPDATE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function deleteDrugClassification(uuid) {
  return function(dispatch) {
    dispatch({ type: DRUG_CLASSIFICATION.DELETE_REQUEST })
    
    return axios.delete(`/api/v1/medicine/classifications/${uuid}`)
      .then(function(response) {
        dispatch({
          type: DRUG_CLASSIFICATION.DELETE_SUCCESS,
          uuid
        })
        
        return { success: true }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to delete'
        
        dispatch({ 
          type: DRUG_CLASSIFICATION.DELETE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

// Dosage Form Actions
export function getDosageForms(params = {}) {
  return function(dispatch) {
    dispatch({ type: DOSAGE_FORM.LIST_REQUEST })
    
    return axios.get('/api/v1/medicine/dosage-forms', { params })
      .then(function(response) {
        const data = response.data.data || []
        
        dispatch({
          type: DOSAGE_FORM.LIST_SUCCESS,
          data,
          total: data.length,
          params
        })
        
        return { success: true, data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Something went wrong'
        
        dispatch({ 
          type: DOSAGE_FORM.LIST_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function createDosageForm(data) {
  return function(dispatch) {
    dispatch({ type: DOSAGE_FORM.CREATE_REQUEST })
    
    return axios.post('/api/v1/medicine/dosage-forms', data)
      .then(function(response) {
        dispatch({
          type: DOSAGE_FORM.CREATE_SUCCESS,
          data: response.data.data
        })
        
        return { success: true, data: response.data.data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to create'
        
        dispatch({ 
          type: DOSAGE_FORM.CREATE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function updateDosageForm(uuid, data) {
  return function(dispatch) {
    dispatch({ type: DOSAGE_FORM.UPDATE_REQUEST })
    
    return axios.put(`/api/v1/medicine/dosage-forms/${uuid}`, data)
      .then(function(response) {
        dispatch({
          type: DOSAGE_FORM.UPDATE_SUCCESS,
          data: response.data.data
        })
        
        return { success: true, data: response.data.data }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to update'
        
        dispatch({ 
          type: DOSAGE_FORM.UPDATE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

export function deleteDosageForm(uuid) {
  return function(dispatch) {
    dispatch({ type: DOSAGE_FORM.DELETE_REQUEST })
    
    return axios.delete(`/api/v1/medicine/dosage-forms/${uuid}`)
      .then(function(response) {
        dispatch({
          type: DOSAGE_FORM.DELETE_SUCCESS,
          uuid
        })
        
        return { success: true }
      })
      .catch(function(error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || 'Failed to delete'
        
        dispatch({ 
          type: DOSAGE_FORM.DELETE_FAILURE, 
          error: errorMessage
        })
        
        return { success: false, error: errorMessage }
      })
  }
}

// Clear notifications
export function clearNotification(entity) {
  return function(dispatch) {
    let type
    switch (entity) {
      case 'medicine':
        type = MEDICINE.CLEAR_NOTIFY
        break
      case 'medicineType':
        type = MEDICINE_TYPE.CLEAR_NOTIFY
        break
      case 'drugClassification':
        type = DRUG_CLASSIFICATION.CLEAR_NOTIFY
        break
      case 'dosageForm':
        type = DOSAGE_FORM.CLEAR_NOTIFY
        break
      default:
        return
    }
    dispatch({ type })
  }
}
