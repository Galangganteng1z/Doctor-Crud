import React, { useEffect, useMemo, useState, Fragment } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Row,
  Col,
  Input,
  Table,
  Button,
  Pagination,
  PaginationItem,
  PaginationLink,
  Spinner,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from 'reactstrap'
import { Edit2, Trash2, MoreVertical, Plus, Search, Check, X } from 'react-feather'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'
import Avatar from '@components/avatar'
import Breadcrumbs from '@components/breadcrumbs'
import { 
  fetchTreatments, 
  deleteTreatment, 
  clearTreatmentErrors,
  clearTreatmentSuccess
} from '@src/store/treatments/actions'

// Toast Components
const SuccessToast = ({ message }) => (
  <Fragment>
    <div className='toastify-header'>
      <div className='title-wrapper'>
        <Avatar size='sm' color='success' icon={<Check size={12} />} />
        <h6 className='toast-title'>Success!</h6>
      </div>
    </div>
    <div className='toastify-body'>
      <span>{message}</span>
    </div>
  </Fragment>
)

const ErrorToast = ({ message }) => (
  <Fragment>
    <div className='toastify-header'>
      <div className='title-wrapper'>
        <Avatar size='sm' color='danger' icon={<X size={12} />} />
        <h6 className='toast-title'>Error!</h6>
      </div>
    </div>
    <div className='toastify-body'>
      <span>{message}</span>
    </div>
  </Fragment>
)

const pageSizeOptions = [5, 10, 25, 50]

function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

const ListTreatment = () => {
  const dispatch = useDispatch()
  
  // Redux state
  const { 
    treatments: items, 
    total, 
    page, 
    limit, 
    search: currentSearch,
    loading, 
    errors,
    success
  } = useSelector(state => state.treatments)

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  // Fetch treatments using Redux
  const fetchTreatmentsData = (params = {}) => {
    dispatch(fetchTreatments(params))
  }

  // Client-side filtering as fallback if backend doesn't filter properly
  const filteredItems = useMemo(() => {
    if (!debouncedSearch || debouncedSearch.trim().length === 0) {
      return items
    }
    
    const searchTerm = debouncedSearch.toLowerCase().trim()
    const filtered = items.filter(item => {
      const treatmentName = (item.treatmentName || item.name || '').toLowerCase()
      const notes = (item.notes || '').toLowerCase()
      
      return treatmentName.includes(searchTerm) || notes.includes(searchTerm)
    })
    
    console.log('Client-side filtering:', {
      searchTerm,
      originalItems: items.length,
      filteredItems: filtered.length,
      limit,
      items: filtered
    })
    
    return filtered
  }, [items, debouncedSearch, limit])

  const totalPages = useMemo(() => {
    if (debouncedSearch && debouncedSearch.trim().length > 0) {
      return Math.max(1, Math.ceil(filteredItems.length / limit))
    }
    return Math.max(1, Math.ceil(items.length / limit))
  }, [items.length, limit, filteredItems.length, debouncedSearch])
  
  // Reset to page 1 when search changes
  useEffect(() => {
    if (page !== 1) {
      fetchTreatmentsData({ page: 1, limit, search: debouncedSearch })
    }
  }, [debouncedSearch])

  // Load treatments on component mount and when search/limit changes
  useEffect(() => {
    console.log('Fetching treatments with search:', debouncedSearch, 'limit:', limit)
    fetchTreatmentsData({ page: 1, limit, search: debouncedSearch })
  }, [debouncedSearch, limit])

  // Debug log to see current state
  useEffect(() => {
    console.log('Current Redux state:', { items, total, page, limit, search: currentSearch })
  }, [items, total, page, limit, currentSearch])

  // Apply pagination to items (both filtered and non-filtered)
  const paginatedItems = useMemo(() => {
    const itemsToPaginate = (debouncedSearch && debouncedSearch.trim().length > 0) ? filteredItems : items
    
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginated = itemsToPaginate.slice(startIndex, endIndex)
    
    console.log('Pagination applied:', {
      page,
      limit,
      startIndex,
      endIndex,
      totalItems: itemsToPaginate.length,
      paginatedItems: paginated.length,
      hasSearch: !!(debouncedSearch && debouncedSearch.trim().length > 0)
    })
    
    return paginated
  }, [items, filteredItems, page, limit, debouncedSearch])

  // Handle errors
  useEffect(() => {
    if (errors.fetchTreatments) {
      toast.error(<ErrorToast message={errors.fetchTreatments} />, { 
        autoClose: 5000, 
        hideProgressBar: true 
      })
    }
  }, [errors.fetchTreatments])

  // Handle delete success
  useEffect(() => {
    if (errors.deleteTreatment) {
      toast.error(<ErrorToast message={errors.deleteTreatment} />, { 
        autoClose: 5000, 
        hideProgressBar: true 
      })
    }
  }, [errors.deleteTreatment])

  // Handle delete success
  useEffect(() => {
    if (success.deleteTreatment) {
      toast.success(<SuccessToast message="Treatment deleted successfully!" />, { 
        autoClose: 3000, 
        hideProgressBar: true 
      })
      // Clear success state to prevent re-triggering
      dispatch(clearTreatmentSuccess())
    }
  }, [success.deleteTreatment, dispatch])

  const handleDelete = async id => {
    const confirm = await Swal.fire({
      title: 'Delete treatment?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      customClass: { confirmButton: 'btn btn-danger', cancelButton: 'btn btn-outline-secondary ml-1' },
      buttonsStyling: false
    })
    
    if (confirm.isConfirmed) {
      dispatch(deleteTreatment(id))
    }
  }

  return (
    <>
      <div className='d-flex justify-content-between align-items-center mb-2'>
        <div className='d-flex align-items-center'>
          <h4 className='mb-0 mr-3' style={{ color: '#5a5a5a', fontWeight: '600', fontSize: '24px' }}>Treatment</h4>
          <div style={{ width: '1px', height: '20px', backgroundColor: '#d8d6de', marginRight: '12px' }}></div>
          <div className='d-flex align-items-center' style={{ fontSize: '14px' }}>
            <Link to='/' style={{ color: '#7367f0', textDecoration: 'none' }}>Home</Link>
            <span style={{ color: '#6c757d', margin: '0 8px' }}>&gt;</span>
            <Link to='/dashboard' style={{ color: '#7367f0', textDecoration: 'none' }}>Dashboard</Link>
            <span style={{ color: '#6c757d', margin: '0 8px' }}>&gt;</span>
            <span style={{ color: '#6c757d' }}>Treatment List</span>
          </div>
        </div>
        <Button 
          color='primary' 
          tag={Link} 
          to='/dashboard/treatment/new' 
          className='d-flex align-items-center'
          style={{ 
            backgroundColor: '#7367f0', 
            borderColor: '#7367f0',
            borderRadius: '6px',
            padding: '10px 20px',
            fontSize: '14px',
            fontWeight: '500',
            height: '40px'
          }}
        >
          <Plus size={16} className='mr-50'/> Add Treatment
        </Button>
      </div>
      
      <Card>
        <CardBody>
          <Row className='mb-2'>
            <Col md='6' className='d-flex align-items-center'>
              <span className='mr-1'>Show</span>
              <Input type='select' value={limit} onChange={e => fetchTreatmentsData({ page: 1, limit: Number(e.target.value), search: debouncedSearch })} style={{ width: 80 }}>
                {pageSizeOptions.map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </Input>
              <span className='ml-1'>entries</span>
            </Col>
            <Col md='6' className='d-flex justify-content-end align-items-center'>
              <div className='position-relative' style={{ width: '200px' }}>
                <Input 
                  placeholder='Search...' 
                  value={search} 
                  onChange={e => setSearch(e.target.value)}
                  onKeyPress={e => {
                    if (e.key === 'Enter') {
                      fetchTreatmentsData({ page: 1, limit, search: search.trim() })
                    }
                  }}
                  style={{ 
                    paddingRight: '35px',
                    borderRadius: '6px',
                    border: '1px solid #d8d6de',
                    fontSize: '14px',
                    height: '38px'
                  }}
                />
                <Search 
                  size={14} 
                  className='position-absolute' 
                  style={{ 
                    right: '10px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    color: '#6c757d',
                    pointerEvents: 'none'
                  }} 
                />
              </div>
            </Col>
          </Row>

          {loading.fetchTreatments ? (
            <div className='text-center my-3'><Spinner color='primary' /></div>
          ) : errors.fetchTreatments ? (
            <div className='text-danger'>{errors.fetchTreatments}</div>
          ) : (
            <div className='table-responsive'>
              <Table hover>
                <thead>
                  <tr>
                    <th style={{ width: 40 }}>#</th>
                    <th>TREATMENT NAME</th>
                    <th className='text-right'>UNIT PRICE</th>
                    <th className='text-right'>SELLING PRICE</th>
                    <th>NOTES</th>
                    <th style={{ width: 60 }} className='text-center'>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedItems.length === 0 && (
                    <tr>
                      <td colSpan='6' className='text-center text-muted py-5'>
                        <div style={{ fontSize: '16px', color: '#5a5a5a', fontWeight: '400' }}>
                          {debouncedSearch ? `No results found for "${debouncedSearch}"` : 'There are no records to display'}
                        </div>
                      </td>
                    </tr>
                  )}
                  {paginatedItems.map((it, idx) => (
                    <tr key={it.id || it.uuid || idx}>
                      <td>{((page - 1) * limit) + idx + 1}</td>
                      <td>{it.treatmentName || it.name}</td>
                      <td className='text-right'>{Number(it.unitPrice || it.unit_price || 0).toLocaleString()}</td>
                      <td className='text-right'>{Number(it.sellingPrice || it.selling_price || 0).toLocaleString()}</td>
                      <td>{it.notes || '-'}</td>
                      <td className='text-center'>
                        <UncontrolledDropdown>
                          <DropdownToggle className='icon-btn hide-arrow' color='transparent' size='sm'>
                            <MoreVertical size={15} />
                          </DropdownToggle>
                          <DropdownMenu right>
                            <DropdownItem tag={Link} to={`/dashboard/treatment/edit/${it.id || it.uuid}`}>
                              <Edit2 size={15} className='mr-50' /> Edit
                            </DropdownItem>
                            <DropdownItem onClick={() => handleDelete(it.id || it.uuid)}>
                              <Trash2 size={15} className='mr-50' /> Delete
                            </DropdownItem>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}

          <Row className='mt-3'>
            <Col sm='12' className='d-flex justify-content-between align-items-center'>
              <div className='text-muted' style={{ fontSize: '14px' }}>
                {debouncedSearch ? `Showing ${paginatedItems.length} of ${filteredItems.length} results` : `Showing ${paginatedItems.length} of ${items.length} results`}
              </div>
              <Pagination className='mb-0'>
                <PaginationItem disabled={page <= 1}>
                  <PaginationLink first onClick={() => fetchTreatmentsData({ page: 1, limit, search: debouncedSearch })} />
                </PaginationItem>
                <PaginationItem disabled={page <= 1}>
                  <PaginationLink previous onClick={() => fetchTreatmentsData({ page: Math.max(1, page - 1), limit, search: debouncedSearch })} />
                </PaginationItem>
                <PaginationItem active>
                  <PaginationLink style={{ backgroundColor: '#7367f0', borderColor: '#7367f0' }}>{page}</PaginationLink>
                </PaginationItem>
                <PaginationItem disabled={page >= totalPages}>
                  <PaginationLink next onClick={() => fetchTreatmentsData({ page: Math.min(totalPages, page + 1), limit, search: debouncedSearch })} />
                </PaginationItem>
                <PaginationItem disabled={page >= totalPages}>
                  <PaginationLink last onClick={() => fetchTreatmentsData({ page: totalPages, limit, search: debouncedSearch })} />
                </PaginationItem>
              </Pagination>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </>
  )
}

export default ListTreatment

