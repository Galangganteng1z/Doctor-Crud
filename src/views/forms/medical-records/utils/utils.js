import { ArrowLeft, ArrowRight, Check, Search, Info, User, Star, Flag, Phone, Home, Mail, UserCheck } from 'react-feather'

export const transformPatientData = ({patient, doctor, unit}) => {    
    if (!patient) {
      return null
    }

    return {
      data: [
        {
          heading: "Identification",
          headingIcon: Info,
          headingColor: 'green',
          data: [
            
            ...(patient?.patientMedicalRecordNumber ? [{ field: "Patient Number", value: patient?.patientMedicalRecordNumber, Icon: User }] : []),
            { field: "IHS", value: patient?.ihs, Icon: User },
            { field: "NIK", value: patient?.nik, Icon: Check },
            { field: "Passport Number", value: patient?.passport, Icon: Star },
            { field: "Family Card Number", value: patient?.familyCard, Icon: Flag }
          ]
        },
        {
          heading: "Unit & Doctor",
          headingIcon: UserCheck,
          headingColor: '#CCCCCC',
          data: [
            { field: "Unit Name", value: unit?.name, Icon: User },
            { field: "Unit Description", value: unit?.description, Icon: Check },
            { field: "Doctor Name", value: doctor?.name, Icon: User },
            { field: "Doctor SIP", value: doctor?.sip, Icon: Check }            
          ]
        },         
        {
          heading: "Identity",
          headingIcon: Info,
          headingColor: 'green',
          data: [
            { field: "Fullname", value: patient?.fullName, Icon: User },
            { field: "Gelar Depan", value: patient?.prefixName, Icon: Check },
            { field: "Gelar Belakang", value: patient?.suffixName, Icon: Star },
            { field: "Birth Date", value: new Date(patient?.birthDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }), Icon: Star },
            { field: "Gender", value: patient?.gender, Icon: Star },
            { field: "Religion", value: patient?.religion, Icon: Star },
            { field: "Marital Status", value: patient?.maritalStatus, Icon: Star }
          ]
        },  
        {
          heading: "Contact",
          headingIcon: Mail,
          headingColor: 'green',
          data: [
            { field: "Phone Number", value: patient?.phoneNumber, Icon: User },
            { field: "Home Number", value: patient?.homeNumber, Icon: Check },
            { field: "Email", value: patient?.email, Icon: Star }
          ]
        },           
        {
          heading: "Address",
          headingIcon: Home,
          headingColor: 'green',
          data: [
            { field: "Country", value: "john.doe", Icon: User },
            { field: "Province", value: "Inactive", Icon: Check },
            { field: "City", value: "User", Icon: Star },
            { field: "District", value: "USA", Icon: Flag },
            { field: "Village", value: "(555) 123-4567", Icon: Phone },
            { field: "Postal Code", value: patient?.postalCode, Icon: Phone },
            { field: "RT", value: patient?.rt, Icon: Phone },
            { field: "RW", value: patient?.rw, Icon: Phone }
          ]
        },        
        {
          heading: "Condition",
          headingIcon: Info,
          headingColor: 'green',
          data: [
            { field: "Is Deceased", value: patient?.isDeceased ? 'Yes' : 'No', Icon: User },
            { field: "Deceased Date", value: patient?.deceasedDateTime, Icon: Check },        
            { field: "Is Multiple Birth", value:  patient?.isMultipleBirth ? 'Yes' : 'No', Icon: User },
            { field: "Multiple Birth", value: patient?.multipleBirth, Icon: Check }
          ]
        }        
      ]
    }  
  }