// Selectors for medicine
const selectMedicineState = state => state.medicine || {}

export const selectMedicines = state => selectMedicineState(state).data || []
export const selectMedicinesLoading = state => selectMedicineState(state).loading || false
export const selectMedicinesTotal = state => selectMedicineState(state).total || 0

export const selectMedicineParams = state => selectMedicineState(state).params || {}
export const selectMedicineError = state => selectMedicineState(state).error
export const selectMedicineSuccess = state => selectMedicineState(state).success

// Selectors for medicine types
const selectMedicineTypeState = state => state.medicineType || {}

export const selectMedicineTypes = state => {
  const medicineTypeState = selectMedicineTypeState(state)
  return medicineTypeState.data || []
}
export const selectMedicineTypesLoading = state => {
  const medicineTypeState = selectMedicineTypeState(state)
  return medicineTypeState.loading || false
}
export const selectMedicineTypesTotal = state => {
  const medicineTypeState = selectMedicineTypeState(state)
  return medicineTypeState.total || 0
}

export const selectMedicineTypeParams = state => {
  const medicineTypeState = selectMedicineTypeState(state)
  return medicineTypeState.params || {}
}
export const selectMedicineTypeError = state => {
  const medicineTypeState = selectMedicineTypeState(state)
  return medicineTypeState.error
}
export const selectMedicineTypeSuccess = state => {
  const medicineTypeState = selectMedicineTypeState(state)
  return medicineTypeState.success
}

// Selectors for drug classifications
const selectDrugClassificationState = state => state.drugClassification || {}

export const selectDrugClassifications = state => selectDrugClassificationState(state).data || []
export const selectDrugClassificationsLoading = state => selectDrugClassificationState(state).loading || false
export const selectDrugClassificationsTotal = state => selectDrugClassificationState(state).total || 0

export const selectDrugClassificationParams = state => selectDrugClassificationState(state).params || {}
export const selectDrugClassificationError = state => selectDrugClassificationState(state).error
export const selectDrugClassificationSuccess = state => selectDrugClassificationState(state).success

// Selectors for dosage forms
const selectDosageFormState = state => state.dosageForm || {}

export const selectDosageForms = state => selectDosageFormState(state).data || []
export const selectDosageFormsLoading = state => selectDosageFormState(state).loading || false
export const selectDosageFormsTotal = state => selectDosageFormState(state).total || 0

export const selectDosageFormParams = state => selectDosageFormState(state).params || {}
export const selectDosageFormError = state => selectDosageFormState(state).error
export const selectDosageFormSuccess = state => selectDosageFormState(state).success
