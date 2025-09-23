// ** Initial State
const initialState = {
  // List
  data: [],
  total: 1,
  params: {},
  allData: [],
  notifySuccessDeleteEncounterMedicine: null,
  notifyFailedDeleteEncounterMedicine: null
}

const TreatmentReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'GET_DATA_ENCOUNTER_MEDICINES':
      return {
        ...state,
        allData: action.allData,
        data: action.data,
        total: action.totalPages,
        params: action.params
      }   
    case 'SUCCESS_DELETE_ENCOUNTER_MEDICINE':
      return {
        ...state, 
        notifySuccessDeleteEncounterMedicine: true
      }
    case 'FAILED_DELETE_ENCOUNTER_MEDICINE':
      return {
        ...state, 
        notifyFailedDeleteEncounterMedicine: true
      }
    case 'RESET_DELETE_ENCOUNTER_MEDICINE':
      return {
        ...state, 
        notifySuccessDeleteEncounterMedicine: null,
        notifyFailedDeleteEncounterMedicine: null
      }  
    default:
      return state
  }
}

export default TreatmentReducer
