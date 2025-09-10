import { Fragment, useState, useEffect } from 'react'
import { ChevronDown, FileText, MoreVertical, Edit, Trash, Calendar } from 'react-feather'
import { Label, Row, Col, Card, CardBody, Badge, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Media } from 'reactstrap'
import Flatpickr from 'react-flatpickr'
import DataTable from 'react-data-table-component'
import { useSelector, useDispatch } from 'react-redux'
import ReactPaginate from 'react-paginate'
import Avatar from '@components/avatar'
import { getDataCPPTs, deleteDataCPPT, getDetailCPPT } from '@src/store/medical-records/actions/index.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { useFacility } from '@src/utility/context/FacilityContext'

import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

const CPPTList = ({ medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID, openEditCPPT }) => {
    const store = useSelector(state => state.medicalRecords)
    const storeMedicalRecordEncounterData = useSelector(state => state.medicalRecords?.medicalRecordEncounterData)  
    const [picker, setPicker] = useState(null)
    const [currentPage, setCurrentPage] = useState(0)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const [searchValue, setSearchValue] = useState('')
    const dispatch = useDispatch()
    const MySwal = withReactContent(Swal)
    const { currentFacility } = useFacility()

    // ** Get data on mount
    useEffect(() => {
        console.log('currentFacility')
        console.log(currentFacility)
        dispatch(
            getDataCPPTs({
                medicalRecordEncounterUUID,
                medicalRecordEncounterUnitUUID,
                page: currentPage + 1, // API is 1-based
                limit: rowsPerPage,
                q: searchValue,
                facility: currentFacility?.uuid
            })
        )  
    }, [dispatch, currentPage, rowsPerPage, searchValue])


    useEffect(() => {    
        if (store.notifyDeleteCPPT) {
          MySwal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'CPPT has been deleted.',
            customClass: {
              confirmButton: 'btn btn-success'
            }
          }).then(() => {
            dispatch({
                type : 'CLEAR_NOTIFY_DELETE_CPPT'
            })
            dispatch(
                getDataCPPTs({
                    medicalRecordEncounterUUID,
                    medicalRecordEncounterUnitUUID,
                    page: currentPage + 1, // convert to 1-based for API
                    limit: rowsPerPage,
                    q: searchValue,
                    facility: currentFacility?.uuid
                })
            )
          })
        }
      }, [store.notifyDeleteCPPT])    
    
    // ** Function to handle filter
    const handleFilter = e => {
        setSearchValue(e.target.value)

        dispatch(
        getDataCPPTs({
            medicalRecordEncounterUUID,
            medicalRecordEncounterUnitUUID,
            page: currentPage,
            limit: rowsPerPage,
            q: e.target.value,
            facility: currentFacility?.uuid
        })
        )
    }

    // ** Function to handle Pagination and get data
    const handlePagination = page => {
        setCurrentPage(page.selected) // keep zero-based for pagination UI
        dispatch(
            getDataCPPTs({
                medicalRecordEncounterUUID,
                medicalRecordEncounterUnitUUID,
                page: page.selected + 1, // convert to 1-based for API
                limit: rowsPerPage,
                q: searchValue,
                facility: currentFacility?.uuid
            })
        )
    }

    const handleDeleteConfirm = (e, medicalRecordEncounterUnitCPPTUUID) => {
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
                deleteDataCPPT({
                    medicalRecordEncounterUUID, 
                    medicalRecordEncounterUnitUUID,
                    medicalRecordEncounterUnitCPPTUUID
                })
            )
            }
        })
    }

    const handleEdit = (e, medicalRecordEncounterUnitCPPTUUID) => {
        e.preventDefault()    
        console.log(`medicalRecordEncounterUnitCPPTUUID : ${medicalRecordEncounterUnitCPPTUUID}`)
        
        dispatch(
            getDetailCPPT({
                medicalRecordEncounterUUID,
                medicalRecordEncounterUnitUUID,
                medicalRecordEncounterUnitCPPTUUID
            })
        )  

        openEditCPPT(medicalRecordEncounterUnitCPPTUUID)
    }

    // ** Function to handle per page
    const handlePerPage = e => {
        dispatch(
            getDataCPPTs({
                medicalRecordEncounterUUID,
                medicalRecordEncounterUnitUUID,
                page: currentPage,
                limit: parseInt(e.target.value),
                q: searchValue,
                facility: currentFacility?.uuid
            })
        )
        setRowsPerPage(parseInt(e.target.value))
    }

    const columns = [            
        {
            name: 'Doctor',
            selector: 'doctorName',
            sortable: true,
            minWidth: '200px',
            cell: row => (
                <div className='d-flex align-items-center'>          
                    <div className='user-info text-truncate'>
                    <span className='d-block font-weight-bold text-truncate'>{row.doctorName}</span>
                    <small>{row.doctorSIP}</small>
                    </div>
                </div>
            )
        },    
        {
            name: 'Recorded By',
            selector: 'recordedBy',
            sortable: true,
            minWidth: '150px',
            cell: row => (
                <div className='d-flex align-items-center'>          
                    <div className='user-info text-truncate'>
                    <span className='d-block font-weight-bold text-truncate'>{row.recorderName}</span>
                    <small>{row.recorderUsername}</small>
                    </div>
                </div>
            )
        },   
        {
            name: 'Recorded At',
            selector: 'recordedAt',
            sortable: true,
            minWidth: '150px',
            cell: row => (               
                new Date(row.recordedAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })
            )
            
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
                        <DropdownItem tag='a' href='/' className='w-100' onClick={e => e.preventDefault() } >
                        <FileText size={15} />
                        <span className='align-middle ml-50'>Details</span>
                        </DropdownItem>                
                        <DropdownItem tag='a' href='/' className='w-100' onClick={e => { handleDeleteConfirm(e, row.medicalRecordEncounterUnitCPPTUUID) }} disabled={storeMedicalRecordEncounterData?.finishAt}>
                            <Trash size={15} />
                            <span className='align-middle ml-50'>Delete</span>
                        </DropdownItem>
                    </DropdownMenu>
                    </UncontrolledDropdown>                    
                    <Edit size={15}
                        onClick={storeMedicalRecordEncounterData?.finishAt ? undefined : e => { handleEdit(e, row.medicalRecordEncounterUnitCPPTUUID) }}
                        className={storeMedicalRecordEncounterData?.finishAt ? 'text-muted' : ''}
                    />
                </div>
                )
            }
        }
    ]
    
    const ExpandableTable = ({ data }) => {
        return (       
        <Row className="p-2">  
            <Col md='12' className="pb-2">
                <span className='font-weight-bold'>Chief Complaint</span> <br/>{data.conditionKeluhanUtama && data.conditionKeluhanUtama !== "" ? data.conditionKeluhanUtama  : '-'}
            </Col>  
            <Col md='12' className="pb-2">
                <span className='font-weight-bold'>Associated Complaints</span> <br/>{data.conditionKeluhanPenyerta && data.conditionKeluhanPenyerta !== "" ? data.conditionKeluhanPenyerta : '-'}
            </Col>  
            <Col md='12' className="pb-2">
                <span className='font-weight-bold'>Procedure</span> <br/>{data.procedure && data.procedure !== "" ? data.procedure : '-'}
            </Col>      
            <Col md='4'>
                <Media className='mb-1'>
                    <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
                    <Media body>
                        <h6 className='mb-0'>{new Date(data.createdAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })}</h6>
                        <small>Created At</small>
                    </Media>
                </Media>           
            </Col>
            <Col md='4'>
                <Media className='mb-1'>
                    <Avatar color='light-primary' className='rounded mr-1' icon={<Calendar size={18} />} />
                    <Media body>
                        <h6 className='mb-0'>{new Date(data.updatedAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })}</h6>
                        <small>Updated At</small>
                    </Media>
                </Media>           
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

    const onFilterDateCPPT = date => {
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

        dispatch(
            getDataCPPTs({
                medicalRecordEncounterUUID,
                medicalRecordEncounterUnitUUID,
                page: currentPage,                
                q: searchValue,
                startDate: formattedStartDate,
                endDate: formattedEndDate,
                facility: currentFacility?.uuid
            })
        )
    }

    return (
        <Row>       
        <Col sm='12'>
            <Card>            
                <Row className='justify-content-start mx-0 mb-1 mt-1'>             
                    <Col md='6' sm='12'>
                        <div className='d-flex align-items-center'>
                            <Label for='search-invoice'>Filter by Date</Label>
                            <Flatpickr
                                value={picker}
                                id='cppt-range-picker'
                                className='form-control ml-50'
                                onChange={onFilterDateCPPT}
                                options={{
                                mode: 'range',                
                                    altInput: true,
                                    altFormat: 'j F Y',
                                    dateFormat: 'Y-m-d'
                                }}
                            />
                        </div>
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
    )
}

export default CPPTList