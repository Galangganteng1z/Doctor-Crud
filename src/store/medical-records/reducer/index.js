// ** Initial State
const initialState = {
  data: [],
  total: 1,
  params: {},
  allData: [],
  notifyDelete: null,
  notifyFailedDelete: null,
  notifySuccessAdd: null,
  notifyFailedAdd: null,

  newlyAddedMedicalRecord: null,

  // For store medical record
  medicalRecordCreationData: null,

  selectedUnit: null,
  selectedDoctor: null,

  selectPatientMethod: null,

  newlyPatient: null,

  failedMessage: null
}

const DataTablesReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'GET_DATA_MEDICAL_RECORD':
      return {
        ...state,
        allData: action.allData,
        data: action.data,
        total: action.totalPages,
        params: action.params
      }
    case 'DELETE_DATA_MEDICAL_RECORD':
      return { 
        ...state,
        notifyDelete: action.notifyDelete // <--- store it
      }
    case 'FAILED_DELETE_DATA_MEDICAL_RECORD':
      return { 
        ...state,
        notifyFailedDelete: action.notifyFailedDelete // <--- store it
      }
    case 'CLEAR_NOTIFY_DELETE_MEDICAL_RECORD':
      return { ...state, notifyDelete: null }
    case 'CLEAR_FAILED_NOTIFY_DELETE_MEDICAL_RECORD':
      return { ...state, notifyFailedDelete: null }
    case 'UPDATE_MEDICAL_RECORD_CREATION_DATA':      
      return { 
        ...state, 
        medicalRecordCreationData: {
          ...state.medicalRecordCreationData,
          ...action
        }
      }
    case 'UPDATE_PATIENT_FORM_DATA':      
      return { 
        ...state, 
        newlyPatient: {
          ...state.newlyPatient,
          ...action
        }
      }      
    case 'UPDATE_SELECTED_UNIT':
      return { 
        ...state,
        selectedUnit: action.unit 
      }
    case 'UPDATE_SELECTED_DOCTOR':
      return { 
        ...state,
        selectedDoctor: action.doctor
      }
    case 'SET_SELECTED_PATIENT_METHOD':
      return { 
        ...state,
        selectPatientMethod: action.selectPatientMethod
      }     
    case 'SUCCESS_ADD_MEDICAL_RECORD':
      return { 
        ...state,
        notifySuccessAdd: true, 
        newlyAddedMedicalRecord: action.newlyAddedMedicalRecord
      }   
    case 'FAILED_ADD_MEDICAL_RECORD':      
      return { 
        ...state,
        notifyFailedAdd: true,
        failedMessage: action.failedMessage
      }   
    case 'RESET_NOTIFY_ADD_MEDICAL_RECORD':
      return { 
        ...state,
        notifySuccessAdd: false, 
        notifyFailedAdd: false,
        failedMessage: null
      }   

    default:
      return state
  }
}

export default DataTablesReducer
