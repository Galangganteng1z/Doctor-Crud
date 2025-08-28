import { Fragment, useState, useEffect, memo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Breadcrumbs from '@components/breadcrumbs'
import { Row, Col, Card, Button, Input, Label, Badge, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap'
import DataTable from 'react-data-table-component'
import { ChevronDown, Plus, MoreVertical, Edit, FileText, Trash } from 'react-feather'
import ReactPaginate from 'react-paginate'
import { useHistory } from 'react-router-dom'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import { getData, deleteData } from '@src/store/medical-records/actions/index.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { formatDateReadable } from '@src/utility/date/date.js'

const Tables = () => {
  const MySwal = withReactContent(Swal)

  // ** Store Vars
  const dispatch = useDispatch()
  const store = useSelector(state => state.medicalRecords)
  const history = useHistory()
   
  // ** State
  const [currentPage, setCurrentPage] = useState(0)
  const [searchValue, setSearchValue] = useState('')
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [modal, setModal] = useState(false)

  // ** Get data on mount
  useEffect(() => {
    dispatch(
      getData({
        page: currentPage + 1, // API is 1-based
        limit: rowsPerPage,
        q: searchValue
      })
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
        dispatch(
          getData({
            page: currentPage + 1, // API is 1-based
            limit: rowsPerPage,
            q: searchValue
          })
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

    dispatch(
      getData({
        page: currentPage,
        limit: rowsPerPage,
        q: e.target.value
      })
    )
  }

  // ** Function to handle Pagination and get data
  const handlePagination = page => {
    setCurrentPage(page.selected) // keep zero-based for pagination UI
    dispatch(
      getData({
        page: page.selected + 1, // convert to 1-based for API
        limit: rowsPerPage,
        q: searchValue
      })
    )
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
    dispatch(
      getData({
        page: currentPage,
        limit: parseInt(e.target.value),
        q: searchValue
      })
    )
    setRowsPerPage(parseInt(e.target.value))
  }

  const status = {
    inprogress: { title: 'Inprogress', color: 'light-primary' },
    finish: { title: 'Finish', color: 'light-success' }  
  }

  const columns = [
    {
      name: 'Medical Record',
      selector: 'encounterNumber',
      sortable: true,
      minWidth: '150px'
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
        switch (row.patientType) {
          case 'outpatient':
            return <Badge color='success' pill>Outpatient</Badge>
          case 'inpatient':
            return <Badge color='warning' pill>Inpatient</Badge>
          default:
            return <Badge color='secondary' pill>-</Badge>          
        }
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
        let s
        if (row.finishAt === null) {
          s = status['inprogress'] || { title: 'Unknown', color: 'light-secondary' }
        } else {
          s = status['finish'] || { title: 'Unknown', color: 'light-secondary' }
        }
        
        return (
        <>
          <Badge color={s.color} pill>
            {s.title}
          </Badge>         
        </>
          
        )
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
      <div className='expandable-content p-2'>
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
          
      </div>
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

  return (
    <Fragment>
      <Breadcrumbs breadCrumbTitle='Medical Record' breadCrumbParent='Medical Record' breadCrumbActive='Medical Records' buttonComponent={buttonAddRecord}/>
      <Row>       
        <Col sm='12'>
          <Card>            
            <Row className='justify-content-end mx-0 mb-1 mt-1'>
              <Col sm='6'>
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
                <Label className='mr-1' for='search-input'>
                  Search
                </Label>
                <Input
                  className='dataTable-filter mb-50'
                  type='text'
                  bsSize='md'
                  id='search-input'
                  value={searchValue}
                  onChange={handleFilter}
                />
              </Col>
            </Row>           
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
