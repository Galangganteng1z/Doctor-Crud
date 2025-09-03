// ** Initial State
const initialState = {
  newFacility: null,
  notifySuccessNewFacility: null,
  notifyFailedNewFacility: null
}

const FacilitiesReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SUCCESS_NEW_FACILITY':
      return {
        ...state, 
        newFacility: {
         ...action.data,
         accessToken: null,
         refreshToken: null
        },
        notifySuccessNewFacility: true
      }
    case 'FAILED_NEW_FACILITY':
      return {
        ...state,         
        notifyFailedNewFacility: true
      }
    case 'CLEAR_NEW_FACILITY':
      return {
        ...state,     
        notifySuccessNewFacility: null,    
        notifyFailedNewFacility: null
      }  
    default:
      return state
  }
}

export default FacilitiesReducer
