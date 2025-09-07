import { Fragment, useState } from 'react'
import classnames from 'classnames'
import { useForm, Controller } from 'react-hook-form'
import { Button, Media, Label, Row, Col, Input, FormGroup, Alert, Form } from 'reactstrap'
import { Home } from 'react-feather'
import Select from 'react-select'
import { jwtDecode } from "jwt-decode"
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const FacilityTabs = () => {
  const MySwal = withReactContent(Swal)
  
  const accessToken = localStorage.getItem('accessToken')                
  const decoded = jwtDecode(accessToken)    
  const facilities = decoded.facilities
  const facilityOptions = facilities.map(el => ({ value: el.uuid, label: el.name }))

  const currentFacilityStr = localStorage.getItem('currentFacility')   
  const currentFacility = JSON.parse(currentFacilityStr)

  // track selected facility
  const [selectedFacility, setSelectedFacility] = useState(
    facilityOptions.find(option => option.value === currentFacility.uuid)
  )

  const handleSave = () => {
    console.log("Selected Facility:", selectedFacility)   

    return MySwal.fire({
      title: 'Are you sure to change facility?',
      text: "This action will change your current facility",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, change it!',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ml-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        const data = {
          uuid: selectedFacility.value,
          name: selectedFacility.label
        }
        // you can also save it to localStorage if needed:
        localStorage.setItem("currentFacility", JSON.stringify(data))

        MySwal.fire({
          icon: 'success',
          title: 'Changed!',
          text: 'Your facility has been updated.',
          customClass: {
            confirmButton: 'btn btn-success'
          }
        }).then(function (result) {
          window.location.reload()
        })
      }
    })
  }


  return (
    <Fragment>      
      <Row>        
        <Col sm='6'>
          <FormGroup>
            <Label for='account-twitter'>Facilities</Label>
            <Select              
              className='react-select'
              classNamePrefix='select'
              defaultValue={facilityOptions.find(option => option.value === currentFacility.uuid)}
              onChange={(option) => setSelectedFacility(option)}
              options={facilityOptions}
              isClearable={false}
            />
          </FormGroup>
        </Col>
        <Col className='mt-2' sm='12'>
          <Button.Ripple type='submit' className='mr-1' color='primary' onClick={handleSave}>
            Save changes
          </Button.Ripple>          
        </Col>
      </Row>
    </Fragment>
  )
}

export default FacilityTabs
