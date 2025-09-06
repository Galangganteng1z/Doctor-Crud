import { Fragment, useState, useEffect, memo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Breadcrumbs from '@components/breadcrumbs'
import { Row, Col, Card, Button, Input, Label, Badge, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, FormGroup } from 'reactstrap'
import DataTable from 'react-data-table-component'
import { ChevronDown, Plus, MoreVertical, Edit, FileText, Trash, ChevronsUp, ChevronsDown } from 'react-feather'
import ReactPaginate from 'react-paginate'
import { useHistory } from 'react-router-dom'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import { getData, deleteData } from '@src/store/medical-records/actions/index.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { formatDateReadable } from '@src/utility/date/date.js'
import AsyncSelect from 'react-select/async'
import { getData as getDataUnit } from '@src/store/units/actions/index.js'
import { getDataOnly as getDataDoctor } from '@src/store/doctors/actions/index.js'
import Select from 'react-select'
import Flatpickr from 'react-flatpickr'
import { useFacility } from '@src/utility/context/FacilityContext'
import '@styles/react/libs/flatpickr/flatpickr.scss'

const Tables = () => {
  const MySwal = withReactContent(Swal)

  // ** Store Vars
  const dispatch = useDispatch()  
  const history = useHistory()
  const { currentFacility } = useFacility()

  const store = useSelector(state => state.medicalRecords)
   
  // ** State
  const [picker, setPicker] = useState(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [searchValue, setSearchValue] = useState('')
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [selectedUnit, setSelectedUnit] = useState(null)
  const [selectedDoctor, setSelectedDoctor] = useState(null)  
  const [filter, setFilter] = useState({})    
  const [isShowAdvancedFilter, setShowAdvancedFilter] = useState(false)  

  const patientTypeOptions = [
    { value: 'outpatient', label: 'Outpatient' },
    { value: 'inpatient', label: 'Inpatient' }    
  ]

  const statusOptions = [
    { value: 'inprogress', label: 'Inprogress' },
    { value: 'finish', label: 'Finish' }    
  ]

  // ** Get data on mount
  useEffect(() => {
    const filterData  = {
      page: currentPage + 1, // API is 1-based
      limit: rowsPerPage,
      q: searchValue,
      unit: selectedUnit?.value,
      doctor: selectedDoctor?.value,
      facility: currentFacility?.uuid
    }
    setFilter(filterData)
    dispatch(
      getData(filterData)
    )  
  }, [dispatch, currentPage, rowsPerPage, searchValue])
  
  useEffect(() => {    
    if (store.notifyDelete) {
      MySwal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'Your file has been deleted.',
        customClass: {
          confirmButton: 'btn btn-success'
        }
      }).then(() => {
        dispatch({ type: 'CLEAR_NOTIFY_DELETE' })
        
        const filterData  = {
          page: currentPage + 1, // API is 1-based
          limit: rowsPerPage,
          q: searchValue,
          unit: selectedUnit?.value,
          doctor: selectedDoctor?.value,
          facility: currentFacility?.uuid
        }
        setFilter(filterData)

        dispatch(
          getData(filterData)
        )
      })
    }
  }, [store.notifyDelete])

  useEffect(() => {    
    if (store.notifyFailedDelete) {
      MySwal.fire({
        icon: 'failed',
        title: 'Failed to Deleted!',
        text: 'Something went wrong on dlete',
        customClass: {
          confirmButton: 'btn btn-outline-danger'
        }
      }).then(() => {
        dispatch({ type: 'CLEAR_FAILED_NOTIFY_DELETE' })
      })
    }
  }, [store.notifyFailedDelete])

  const buttonAddRecord = (
    <Button.Ripple className='md-2' color='primary' onClick={() => history.push('/medical-records/add')}>
      <Plus size={15} />
      <span className='align-middle ml-50'>Add Medical Record</span>
    </Button.Ripple>
  )
  
  // ** Function to handle filter
  const handleFilter = e => {
    setSearchValue(e.target.value)
    const filterData = {
      ...filter, 
      q: e.target.value      
    }
    setFilter(filterData)
    dispatch(getData(filterData))
  }

  // ** Function to handle Pagination and get data
  const handlePagination = page => {
    setCurrentPage(page.selected) // keep zero-based for pagination UI
    const filterData = {
      ...filter, 
      page: page.selected + 1 // convert to 1-based for API
    }
    setFilter(filterData)
    dispatch(getData(filterData))
  }

  const handleDeleteConfirm = (e, medicalRecordEncounterUUID) => {
    e.preventDefault()
    return MySwal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ml-1'
      },
      buttonsStyling: false
    }).then(function (result) {         
      if (result.isConfirmed) {
        dispatch(
          deleteData({
            medicalRecordEncounterUUID
          })
        )
      }
    })
  }

  // ** Function to handle per page
  const handlePerPage = e => {
    const filterData = {
      ...filter, 
      limit: parseInt(e.target.value)
    }
    setFilter(filterData)
    dispatch(getData(filterData))
    setRowsPerPage(parseInt(e.target.value))
  }

  const status = {
    inprogress: { title: 'Inprogress', color: 'light-primary' },
    finish: { title: 'Finish', color: 'light-success' }  
  }

  const getStatus = (finishAt) => {
    let s
    if (finishAt === null) {
      s = status['inprogress'] || { title: 'Unknown', color: 'light-secondary' }
    } else {
      s = status['finish'] || { title: 'Unknown', color: 'light-secondary' }
    }
    
    return <Badge color={s.color} pill>
      {s.title}
    </Badge>           
  }

  const getPatientTye = (patientType) => {
    switch (patientType) {
      case 'outpatient':
        return <Badge color='success' pill>Outpatient</Badge>
      case 'inpatient':
        return <Badge color='warning' pill>Inpatient</Badge>
      default:
        return <Badge color='secondary' pill>-</Badge>          
    }
  }

  const columns = [
    {
      name: 'Medical Record',
      selector: 'encounterNumber',
      sortable: true,
      minWidth: '190px'
    },
    {
      name: 'Patient',
      // selector: 'patientFullName',
      sortable: true,
      minWidth: '150px',
      cell: row => (
        <div className='d-flex align-items-center'>          
          <div className='user-info text-truncate'>
            <span className='d-block font-weight-bold text-truncate'>{row.patientFullName}</span>
            <small>{row.patientMedicalRecordNumber}</small>
          </div>
        </div>
      )
    },
    {
      name: 'Type',
      selector: 'patientType',
      sortable: true,
      minWidth: '100px',
      cell: row => {
        return getPatientTye(row.patientType)    
      }
    },   
    {
      name: 'Current Unit',
      selector: 'unitName',
      sortable: true,
      minWidth: '150px'
    },   
    {
      name: 'Doctor',
      selector: 'doctorName',
      sortable: true,
      minWidth: '150px'     
    },    
    {
      name: 'Registration',
      selector: 'startAt',
      sortable: true,
      minWidth: '200px',
      cell: row => {
        return formatDateReadable(row?.startAt)
      }
      
    },   
    {
      name: 'Status',
      selector: 'status',
      sortable: true,
      minWidth: '120px',
      cell: row => {
        return getStatus(row.finishAt)
      }
    },
    {
      name: 'Actions',
      allowOverflow: true,
      cell: row => {
        return (
          <div className='d-flex'>
            <UncontrolledDropdown>
              <DropdownToggle className='pr-1' tag='span'>
                <MoreVertical size={15} />
              </DropdownToggle>
              <DropdownMenu right>
                <DropdownItem tag='a' href={`/medical-records/encounter/${row.medicalRecordEncounterUUID}/medical-record-unit/${row.latestMedicalRecordEncounterUnitUUID}`} className='w-100'>
                  <FileText size={15} />
                  <span className='align-middle ml-50'>Details</span>
                </DropdownItem>                
                <DropdownItem tag='a' href='/' className='w-100' onClick={e => { handleDeleteConfirm(e, row.medicalRecordEncounterUUID) }}>
                  <Trash size={15} />
                  <span className='align-middle ml-50'>Delete</span>
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
            <Edit size={15} />
          </div>
        )
      }
    }
  ]

  const ExpandableTable = ({ data }) => {
    return (
      <Row className='p-2'>
        <Col md='4'>
          <p>
            <span className='font-weight-bold'>Medical Record:</span> {data.encounterNumber}
          </p>
          <p>
            <span className='font-weight-bold'>Patient Name:</span> {data.patientFullName}
          </p>  
          <p>
            <span className='font-weight-bold'>Patient Medical Record:</span> {data.patientMedicalRecordNumber}
          </p>  
          <p>
            <span className='font-weight-bold'>Patient Type:</span> {getPatientTye(data.patientType)}
          </p>  
        </Col>
        <Col md='4'>
          <p>
            <span className='font-weight-bold'>Unit:</span> {data.unitName}
          </p>      
          <p>
            <span className='font-weight-bold'>Doctor:</span> {data.doctorName}
          </p> 
          <p>
            <span className='font-weight-bold'>Status:</span> {getStatus(data.finishAt)}
          </p>  
        </Col>
        <Col md='4'>
          <p>
            <span className='font-weight-bold'>Registration At:</span> {formatDateReadable(data.registrationAt)}
          </p>  
          <p>
            <span className='font-weight-bold'>Start At:</span> {formatDateReadable(data.startAt)}
          </p>  
          <p>
            <span className='font-weight-bold'>Arrived At:</span> {formatDateReadable(data.arrivedAt)}
          </p>         
          <p>
            <span className='font-weight-bold'>Inprogress At:</span> {formatDateReadable(data.inProgressAt)}
          </p> 
          <p>
            <span className='font-weight-bold'>End At:</span> {formatDateReadable(data.endAt)}
          </p>                
          <p>
            <span className='font-weight-bold'>Finish At:</span> {formatDateReadable(data.finishAt)}
          </p> 
        </Col>
      </Row>      
    )
  }

  // ** Custom Pagination
  const CustomPagination = () => {
    const count = store.total    
    
    return <ReactPaginate
      previousLabel={''}
      nextLabel={''}
      forcePage={currentPage}
      onPageChange={page => handlePagination(page)}
      pageCount={count || 1}
      breakLabel={'...'}
      pageRangeDisplayed={2}
      marginPagesDisplayed={2}
      activeClassName={'active'}
      pageClassName={'page-item'}
      nextLinkClassName={'page-link'}
      nextClassName={'page-item next'}
      previousClassName={'page-item prev'}
      previousLinkClassName={'page-link'}
      pageLinkClassName={'page-link'}
      breakClassName='page-item'
      breakLinkClassName='page-link'
      containerClassName={'pagination react-paginate separated-pagination pagination-sm justify-content-end pr-1'}
    />
  }

  // Unit
  const loadUnitOptions = (inputValue, callback) => {        
    getDataUnit({
      page: 1,
      limit: 100,
      q: inputValue,
      facility: currentFacility?.uuid
    })
    .then(list => {
      callback([...list])
    })
  }

  const handleInputUnit = newValue => {
    const val = newValue
    return val
  }

  const selectUnit = selectedOption => {
    if (selectedOption) {      
      setSelectedUnit({
        value: selectedOption.value,
        label: selectedOption.label,
        code: selectedOption.code,
        description: selectedOption.description
      })  

      const filterData = {
        ...filter, 
        unit: selectedOption.value
      }
      setFilter(filterData)      
      dispatch(getData(filterData))
    } else {
      setSelectedUnit(null)          
      const filterData = {
        ...filter, 
        unit: null
      }
      setFilter(filterData)
      dispatch(getData(filterData))
    }
  }

  // Doctor
  const loadDoctorOptions = (inputValue, callback) => {    
    getDataDoctor({
      page: 1,
      limit: 100,
      q: inputValue,
      facility: currentFacility?.uuid
    })
    .then(list => {
      callback([...list])
    })
  }

  const handleInputDoctor = newValue => {
    const val = newValue
    return val
  }

  const selectDoctor = selectedOption => {
    if (selectedOption) {      
      setSelectedDoctor({
        value: selectedOption.value,
        label: selectedOption.label,
        imageUrl: selectedOption.imageUrl,
        sip: selectedOption.sip
      })   
      const filterData = {
        ...filter, 
        doctor: selectedOption.value
      }
      setFilter(filterData)
      dispatch(getData(filterData))   
    } else {
      setSelectedDoctor(null)  
      const filterData = {
        ...filter, 
        doctor: null
      }
      setFilter(filterData)
      dispatch(getData(filterData))       
    }
  }

  const selectPatientType = selectedOption => {
    if (selectedOption) {            
      const filterData = {
        ...filter, 
        patientType: selectedOption.value
      }
      setFilter(filterData)
      dispatch(getData(filterData))   
    } else {      
      const filterData = {
        ...filter, 
        patientType: null
      }
      setFilter(filterData)
      dispatch(getData(filterData))       
    }
  }

  const selectStatus = selectedOption => {
    if (selectedOption) {            
      const filterData = {
        ...filter, 
        status: selectedOption.value
      }
      setFilter(filterData)
      dispatch(getData(filterData))   
    } else {      
      const filterData = {
        ...filter, 
        status: null
      }
      setFilter(filterData)
      dispatch(getData(filterData))       
    }
  }

  const onFilterDate = date => {
    setPicker(date)
    console.log(date)
    console.log(date[0])
    console.log(date[1])

    // const formatLocalDate = d => d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : ''

    const formatLocalDate = d => {
        if (!d) return ''
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
          d.getDate()
        ).padStart(2, '0')}`
      }
      
    const formattedStartDate = formatLocalDate(date[0])
    const formattedEndDate = formatLocalDate(date[1])
    console.log('Start Date:', formattedStartDate)
    console.log('End Date:', formattedEndDate)

    const filterData = {
      ...filter, 
      startDate: formattedStartDate,
      endDate: formattedEndDate
    }
    setFilter(filterData)
    dispatch(getData(filterData))     
  }
  return (
    <Fragment>
      <Breadcrumbs breadCrumbTitle='Medical Record' breadCrumbParent='Medical Record' breadCrumbActive='Medical Records' buttonComponent={buttonAddRecord}/>
      <Row>       
        <Col sm='12'>
          <Card>            
            <Row className='justify-content-end mx-0 mb-1 mt-1'>
              <Col className='d-flex align-items-center justify-content-start' md='6'>
                <div className='d-flex align-items-center'>
                  <Label for='sort-select'>show</Label>
                  <Input
                    className='dataTable-select'
                    type='select'
                    id='sort-select'
                    value={rowsPerPage}
                    onChange={e => handlePerPage(e)}
                  >                    
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={75}>75</option>
                    <option value={100}>100</option>
                  </Input>
                  <Label for='sort-select'>entries</Label>
                </div>
              </Col>              
              <Col className='d-flex align-items-center justify-content-end' md='6' sm='12'>                
                <Input
                  className='dataTable-filter'
                  type='text'
                  bsSize='md'
                  id='search-input'
                  value={searchValue}
                  onChange={handleFilter}
                  placeholder="Search..."
                />
                <Button.Ripple className='btn-icon ml-1' color='warning' onClick={() => { setShowAdvancedFilter(!isShowAdvancedFilter) }} outline={isShowAdvancedFilter}>
                  {isShowAdvancedFilter ? <ChevronsUp size={16}/> : <ChevronsDown size={16} />}                  
                  
                </Button.Ripple>
              </Col>              
            </Row>  

            { isShowAdvancedFilter ? <Row className='mx-0 mb-1 mt-1'>
              <Col md='3'>                                  
                <AsyncSelect
                  isClearable={true}              
                  className='react-select flex-grow-1'
                  classNamePrefix='select'
                  name='callback-react-select'
                  loadOptions={loadUnitOptions}
                  defaultOptions
                  onInputChange={handleInputUnit}
                  onChange={selectUnit}                    
                  placeholder="Choose Unit..."
                />                          
              </Col>  
              <Col md='3'>
                <FormGroup>                              
                  <AsyncSelect
                    isClearable={true}
                    className='react-select'
                    classNamePrefix='select'
                    name='callback-react-select'
                    loadOptions={loadDoctorOptions}
                    defaultOptions
                    onInputChange={handleInputDoctor}
                    onChange={selectDoctor}
                    placeholder="Choose Doctor..."
                  />            
                </FormGroup>
              </Col>
              <Col md='2' >
                <Select                  
                  className='react-select'
                  classNamePrefix='select'                  
                  name='patientType'
                  options={patientTypeOptions}
                  isClearable
                  placeholder="Patient Type..."
                  onChange={selectPatientType}
                />
              </Col>
              <Col md='4' sm='12'>
                <Flatpickr
                    value={picker}
                    id='cppt-range-picker'
                    className='form-control ml-50'
                    onChange={onFilterDate}
                    options={{
                    mode: 'range',                
                        altInput: true,
                        altFormat: 'j F Y',
                        dateFormat: 'Y-m-d'
                    }}
                    placeholder='Choose Registration Date...'
                />
              </Col>
              <Col md='3' >
                <Select                  
                  className='react-select'
                  classNamePrefix='select'                  
                  name='status'
                  options={statusOptions}
                  isClearable
                  placeholder="Choose Status..."
                  onChange={selectStatus}
                />
              </Col>
            </Row> : <></> }     

            <DataTable
              noHeader
              pagination
              expandableRows
              paginationServer
              className='react-dataTable'
              columns={columns}
              expandOnRowClicked
              sortIcon={<ChevronDown size={10} />}
              paginationComponent={CustomPagination}
              expandableRowsComponent={<ExpandableTable />}
              data={store.allData}
            />
          </Card>
        </Col>       
      </Row>
    </Fragment>
  )
}

export default memo(Tables)
