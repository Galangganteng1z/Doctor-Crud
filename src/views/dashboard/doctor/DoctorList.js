import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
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
import { Edit2, Trash2, MoreVertical, Plus, ChevronRight, Eye } from 'react-feather'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import { deleteDoctor, fetchDoctors } from '@src/store/doctors/actions'

const pageSizeOptions = [5, 10, 25, 50]

function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

function getInitials(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const DoctorList = () => {
  const dispatch = useDispatch()
  const { items, total, loading, error } = useSelector(state => state.doctors || { items: [], total: 0, loading: false, error: null })
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  // Fetch all data once, then handle pagination locally
  useEffect(() => {
    dispatch(fetchDoctors({ page: 1, limit: 1000, search: '' })) // Fetch all data
  }, [dispatch])

  // Local filter
  const filtered = useMemo(() => {
    const q = (debouncedSearch || '').toString().trim().toLowerCase()
    if (!q) return items
    return items.filter(it => {
      const vals = [it.name, it.nik, it.sip, it.phone]
      for (let i = 0; i < vals.length; i += 1) {
        const v = vals[i]
        if ((v || '').toString().toLowerCase().includes(q)) return true
      }
      return false
    })
  }, [items, debouncedSearch])

  // Paginated items for display
  const paginatedItems = useMemo(() => {
    const start = (page - 1) * limit
    const end = start + limit
    return filtered.slice(start, end)
  }, [filtered, page, limit])

  const totalPages = useMemo(() => Math.max(1, Math.ceil(filtered.length / limit)), [filtered.length, limit])

  // Reset page when search changes
  useEffect(() => {
    setPage(1)
  }, [debouncedSearch])

  // Pagination render function
  const renderPagination = () => {
    const pages = []
    const maxVisiblePages = 5
    let startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2))
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }

    // Previous button
    pages.push(
      <PaginationItem key="prev" disabled={page === 1}>
        <PaginationLink onClick={() => setPage(page - 1)}>
          Previous
        </PaginationLink>
      </PaginationItem>
    )

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <PaginationItem key={i} active={i === page}>
          <PaginationLink onClick={() => setPage(i)}>
            {i}
          </PaginationLink>
        </PaginationItem>
      )
    }

    // Next button
    pages.push(
      <PaginationItem key="next" disabled={page === totalPages}>
        <PaginationLink onClick={() => setPage(page + 1)}>
          Next
        </PaginationLink>
      </PaginationItem>
    )

    return pages
  }

  function handleEdit(id) { window.location.href = `/dashboard/doctor/new?id=${id}` }
  
  function handleView(id) {
    // TODO: Implement view functionality
    console.log('View doctor:', id)
  }

  function handleDelete(id) {
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete doctor with ID: ${id}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await dispatch(deleteDoctor(id))
          Swal.fire('Deleted!', 'Doctor has been deleted.', 'success')
        } catch (e) {
          Swal.fire('Error', e?.message || 'Failed to delete doctor', 'error')
        }
      }
    })
  }

  function handleFilterClick() {
    setSearch('')
    setPage(1)
    Swal.fire({
      title: 'Filter',
      text: 'Search cleared. Advanced filter coming soon.',
      icon: 'info',
      confirmButtonText: 'OK'
    })
  }

  return (
    <>
      <div className='d-flex justify-content-between align-items-center mb-2'>
        <div className='d-flex align-items-center'>
          <h4 className='mb-0 mr-3' style={{ color: '#5a5a5a', fontWeight: '600', fontSize: '24px' }}>Doctor</h4>
          <div style={{ width: '1px', height: '20px', backgroundColor: '#d8d6de', marginRight: '12px' }}></div>
          <div className='d-flex align-items-center' style={{ fontSize: '14px' }}>
            <Link to='/' style={{ color: '#7367f0', textDecoration: 'none' }}>Home</Link>
            <span style={{ color: '#6c757d', margin: '0 8px' }}>&gt;</span>
            <Link to='/dashboard' style={{ color: '#7367f0', textDecoration: 'none' }}>Dashboard</Link>
            <span style={{ color: '#6c757d', margin: '0 8px' }}>&gt;</span>
            <span style={{ color: '#6c757d' }}>Doctor List</span>
          </div>
        </div>
        <Button 
          color='primary' 
          tag={Link} 
          to='/dashboard/doctor/new' 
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
          <Plus size={16} className='mr-50'/> Add Doctor
        </Button>
      </div>
      <Card>
      <CardBody className='p-0'>
        {/* spacing between header and list */}
        <div style={{ height: '12px' }} />

        {/* Toolbar: Show entries on left, Search + Add on right */}
        <div className='px-2 px-md-3 py-2'>
          <Row className='g-2 align-items-center'>
            <Col xs='12' md='6' className='d-flex align-items-center gap-2'>
              <span className='text-muted small'>Show</span>
              <Input
                type='select'
                value={limit}
                onChange={e => { setPage(1); setLimit(Number(e.target.value)) }}
                style={{ width: 80 }}
                size='sm'
              >
                {pageSizeOptions.map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </Input>
              <span className='text-muted small'>entries</span>
            </Col>
            <Col xs='12' md='6'>
              <div className='d-flex align-items-center gap-2 justify-content-md-end'>
                <Input
                  placeholder='Search...'
                  value={search}
                  onChange={(e) => { setPage(1); setSearch(e.target.value) }}
                  size='sm'
                  style={{ maxWidth: 340 }}
                />
              </div>
            </Col>
          </Row>
        </div>

        {error && (
          <div className='px-2 px-md-3 text-danger small mb-1'>
            {error}
          </div>
        )}
        {/* Table */}
        <div className='table-responsive'>
          <Table className='table-hover'>
            <thead>
              <tr>
                <th></th>
                <th>PHOTO</th>
                <th>NAME</th>
                <th>NIK</th>
                <th>SIP</th>
                <th>PHONE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className='text-center py-4'>
                    <Spinner size='sm' className='me-2' />
                    Loading...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={8} className='text-center text-danger py-4'>
                    {error}
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className='text-center text-muted py-4'>
                    No data found
                  </td>
                </tr>
              ) : (
                paginatedItems.map((item, idx) => {
                  const name = item.name || '-'
                  const photo = item.photoUrl || item.imageUrl
                  return (
                    <tr key={`${item.id || item.uuid || idx}-row`}>
                      <td>
                        <ChevronRight size={16} className='text-muted' />
                      </td>
                      <td>
                        {photo ? (
                          <img src={photo} alt={name} style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: '50%' }} />
                        ) : (
                          <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#EEE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#666' }}>
                            {getInitials(name)}
                          </div>
                        )}
                      </td>
                      <td>
                        <div>
                          <strong>{name}</strong>
                          <br />
                          <small className='text-muted'>{item.sip || '-'}</small>
                        </div>
                      </td>
                      <td>
                        <code className='text-muted'>{item.nik || '-'}</code>
                      </td>
                      <td>{item.sip || '-'}</td>
                      <td>{item.phone || '-'}</td>
                      <td>
                        {item.isActive ? (
                          <span className='badge bg-success'>Active</span>
                        ) : (
                          <span className='badge bg-secondary'>Inactive</span>
                        )}
                      </td>
                      <td>
                        <div className='d-flex gap-1'>
                          <UncontrolledDropdown>
                            <DropdownToggle className='pr-1' tag='span'>
                              <Button color='flat-secondary' size='sm'>
                                <MoreVertical size={14} />
                              </Button>
                            </DropdownToggle>
                            <DropdownMenu right>
                              <DropdownItem onClick={() => handleView(item.id || item.uuid)}>
                                <Eye size={14} className='me-50' />
                                View
                              </DropdownItem>
                              <DropdownItem onClick={() => handleEdit(item.id || item.uuid)}>
                                <Edit2 size={14} className='me-50' />
                                Edit
                              </DropdownItem>
                              <DropdownItem divider />
                              <DropdownItem onClick={() => handleDelete(item.id || item.uuid)}>
                                <Trash2 size={14} className='me-50' />
                                Delete
                              </DropdownItem>
                            </DropdownMenu>
                          </UncontrolledDropdown>
                          <Button color='flat-primary' size='sm' onClick={() => handleEdit(item.id || item.uuid)}>
                            <Edit2 size={14} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </Table>
        </div>

        {/* Pagination */}
        {filtered.length > 0 && (
          <Row className='mt-3'>
            <Col md={6}>
              <p className='text-muted'>
                Showing {((page - 1) * limit) + 1} to {Math.min(page * limit, filtered.length)} of {filtered.length} entries
              </p>
            </Col>
            <Col md={6}>
              <div className='d-flex justify-content-end'>
                <Pagination>
                  {renderPagination()}
                </Pagination>
              </div>
            </Col>
          </Row>
        )}
      </CardBody>
    </Card>
    </>
  )
}

export default DoctorList

