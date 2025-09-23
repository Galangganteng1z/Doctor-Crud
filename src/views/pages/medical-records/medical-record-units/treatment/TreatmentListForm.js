import { Fragment, useState, useEffect } from 'react'
import { ChevronDown, FileText, MoreVertical, Edit, Trash, Calendar } from 'react-feather'
import { Label, Row, Col, Card, CardBody, Badge, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Media } from 'reactstrap'
import Flatpickr from 'react-flatpickr'
import DataTable from 'react-data-table-component'
import { useSelector, useDispatch } from 'react-redux'
import ReactPaginate from 'react-paginate'
import Avatar from '@components/avatar'
import { getDataEncounterTreatments, deleteDataTreatment } from '@src/store/treatments/actions/index.js'
import { getDetailTreatment } from '@src/store/medical-records/actions/index.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { useFacility } from '@src/utility/context/FacilityContext'

import 'bs-stepper/dist/css/bs-stepper.min.css'
import '@src/@core/scss/base/plugins/forms/form-wizard.scss'
import '@styles/base/pages/medical-records/edit.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

const TreatmentList = ({ medicalRecordEncounterUUID, medicalRecordEncounterUnitUUID, openEditTreatment }) => {
    const store = useSelector(state => state.treatments)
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
        dispatch(
            getDataEncounterTreatments({
                medicalRecordEncounterUUID,
                params: {
                    page: currentPage + 1, // API is 1-based
                    limit: rowsPerPage,
                    q: searchValue,
                    facility: currentFacility?.uuid
                }                
            })
        )  
    }, [dispatch, currentPage, rowsPerPage, searchValue])


    useEffect(() => {    
        if (store.notifySuccessDeleteEncounterTreatment) {
          MySwal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'Treatment has been deleted.',
            customClass: {
              confirmButton: 'btn btn-success'
            }
          }).then(() => {
            dispatch({
                type : 'RESET_DELETE_ENCOUNTER_TREATMENT'
            })
            dispatch(
                getDataEncounterTreatments({
                    medicalRecordEncounterUUID,
                    params: {
                        page: currentPage + 1, // convert to 1-based for API
                        limit: rowsPerPage,
                        q: searchValue,
                        facility: currentFacility?.uuid
                    }
                })
            )
          })
        }
    }, [store.notifySuccessDeleteEncounterTreatment]) 
    

    // ** Function to handle Pagination and get data
    const handlePagination = page => {
        setCurrentPage(page.selected) // keep zero-based for pagination UI
        dispatch(
            getDataEncounterTreatments({
                medicalRecordEncounterUUID,
                params: {
                    page: page.selected + 1, // convert to 1-based for API
                    limit: rowsPerPage,
                    q: searchValue,
                    facility: currentFacility?.uuid
                }
            })
        )
    }

    const handleDeleteConfirm = (e, uuid) => {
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
                deleteDataTreatment({
                    medicalRecordEncounterUUID, 
                    uuid
                })
            )
            }
        })
    }

    const handleEdit = (e, encounterTreatmentUUID) => {
        e.preventDefault()            
        
        dispatch(
            getDetailTreatment({
                medicalRecordEncounterUUID,
                encounterTreatmentUUID                
            })
        )  

        openEditTreatment(encounterTreatmentUUID)
    }

    // ** Function to handle per page
    const handlePerPage = e => {
        dispatch(
            getDataEncounterTreatments({
                medicalRecordEncounterUUID,
                params: {
                    page: currentPage,
                    limit: parseInt(e.target.value),
                    q: searchValue,
                    facility: currentFacility?.uuid
                }                
            })
        )
        setRowsPerPage(parseInt(e.target.value))
    }

    const columns = [            
        {
            name: 'Treatment/Action',
            selector: 'treatment',
            sortable: true,
            minWidth: '200px',
            cell: row => (
                <div className='d-flex align-items-center'>          
                    <div className='user-info text-truncate'>
                    <span className='d-block font-weight-bold text-truncate'>{row.name}</span>
                    <small>{row.treatmentType}</small>
                    </div>
                </div>
            )
        },                   
        {
            name: 'Price & Qty',
            selector: 'qty_price',
            sortable: true,
            minWidth: '150px',
            cell: row => {
                const price = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(row.price)
                return `${price}   (${row.qty})`
            }
        },
        {
            name: 'total',
            selector: 'total',
            sortable: true,
            minWidth: '150px',
            cell: row => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(row.total)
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
                        <DropdownItem tag='a' href='/' className='w-100' onClick={e => { handleDeleteConfirm(e, row.uuid) }}>
                            <Trash size={15} />
                            <span className='align-middle ml-50'>Delete</span>
                        </DropdownItem>
                    </DropdownMenu>
                    </UncontrolledDropdown>                    
                    <Edit size={15}
                        onClick={storeMedicalRecordEncounterData?.finishAt ? undefined : e => { handleEdit(e, row.uuid) }}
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
                <span className='font-weight-bold'>Created By</span> <br/>{data.createdBy?.name ? data.createdBy?.name : '-'}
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

    const onFilterDateTreatment = date => {
        setPicker(date)                
        const formatLocalDate = d => {
            if (!d) return ''
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
              d.getDate()
            ).padStart(2, '0')}`
          }
          
        const formattedStartDate = formatLocalDate(date[0])
        const formattedEndDate = formatLocalDate(date[1])        

        dispatch(
            getDataEncounterTreatments({
                medicalRecordEncounterUUID,
                params: {
                    page: currentPage,                
                    q: searchValue,
                    startDate: formattedStartDate,
                    endDate: formattedEndDate,
                    facility: currentFacility?.uuid
                }                 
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
                                onChange={onFilterDateTreatment}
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

export default TreatmentList