// ** Initial State
const initialState = {
  // List
  data: [],
  total: 1,
  params: {},
  allData: [],

  notifySuccessDeleteEncounterTreatment: null,
  notifyFailedDeleteEncounterTreatment: null
}

const TreatmentReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'GET_DATA_ENCOUNTER_TREATMENTS':
      return {
        ...state,
        allData: action.allData,
        data: action.data,
        total: action.totalPages,
        params: action.params
      }      
      case 'SUCCESS_DELETE_ENCOUNTER_TREATMENT':
        return {
          ...state, 
          notifySuccessDeleteEncounterTreatment: true
        }
      case 'FAILED_DELETE_ENCOUNTER_TREATMENT':
        return {
          ...state, 
          notifyFailedDeleteEncounterTreatment: true
        }
      case 'RESET_DELETE_ENCOUNTER_TREATMENT':
        return {
          ...state, 
          notifySuccessDeleteEncounterTreatment: null,
          notifyFailedDeleteEncounterTreatment: null
        }
    default:
      return state
  }
}

export default TreatmentReducer
