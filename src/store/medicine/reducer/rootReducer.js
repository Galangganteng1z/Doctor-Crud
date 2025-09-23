import { combineReducers } from 'redux'
import {
  medicineReducer,
  medicineTypeReducer,
  drugClassificationReducer,
  dosageFormReducer
} from '../reducer'

// Combine all medicine-related reducers
const medicineRootReducer = combineReducers({
  medicine: medicineReducer,
  medicineType: medicineTypeReducer,
  drugClassification: drugClassificationReducer,
  dosageForm: dosageFormReducer
})

export {
  medicineReducer,
  medicineTypeReducer,
  drugClassificationReducer,
  dosageFormReducer,
  medicineRootReducer as default
}
