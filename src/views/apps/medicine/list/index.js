// ** React Imports
import { Fragment, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

// ** Third Party Components
import axios from 'axios'
import ReactPaginate from 'react-paginate'
import { ChevronDown, Edit, Trash2, Plus } from 'react-feather'
import DataTable from 'react-data-table-component'

// ** Reactstrap Imports
import { Button, Card, CardBody, CardHeader, CardTitle, Col, CustomInput, Input, Label, Row } from 'reactstrap'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

// ** Custom Components
import Breadcrumbs from '@components/breadcrumbs'
import { getMedicines } from '@src/store/medicine/actions'

const MedicineList = ({ history }) => {
  const dispatch = useDispatch()
  const medicineState = useSelector(state => {
    console.log('Redux State:', state.medicine)
    return state.medicine || {}
  })
  const { data = [], total = 0, loading = false, error = null, params: storeParams = {} } = medicineState
  
  // Debug log to check the data structure
  useEffect(() => {
    console.log('Medicine List Data:', data)
    console.log('Medicine List Loading:', loading)
    console.log('Medicine List Error:', error)
  }, [data, loading, error])
  const initialLimit = storeParams.limit || 10
  const initialOffset = storeParams.offset || 0
  const initialQ = storeParams.q || ''
  const [limit, setLimit] = useState(initialLimit)
  const [offset, setOffset] = useState(initialOffset)
  const [search, setSearch] = useState(initialQ)

  function fetchData () {
    try {
      const params = { 
        limit, 
        offset, 
        q: search.trim() 
      }
      
      return dispatch(getMedicines(params))
    } catch (err) {
      console.error('Error fetching medicines:', err)
      return Promise.reject(err)
    }
  }

  // Debounce search to avoid too many API calls
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      // Reset to first page when search changes
      if (offset !== 0) {
        setOffset(0)
      } else {
        fetchData()
      }
    }, 500)
    
    return () => clearTimeout(timeoutId)
  }, [search])
  
  // Handle pagination changes
  useEffect(() => {
    fetchData()
  }, [limit, offset])

  function handleDelete (uuid) {
    const { deleteMedicine } = require('@src/store/medicine/actions')
    dispatch(deleteMedicine(uuid)).then(() => fetchData())
  }

  const safeName = rel => {
    if (!rel) return '-'
    if (rel.name) return rel.name
    if (rel.display) return rel.display
    if (rel.code) return rel.code
    return '-'
  }

  const columns = [
    {
      name: 'Code',
      selector: 'code',
      sortable: true,
      minWidth: '150px',
      cell: row => row.code || '-'
    },
    {
      name: 'Internal Code',
      selector: 'codeInternal',
      sortable: true,
      minWidth: '150px',
      cell: row => row.codeInternal || '-'
    },
    {
      name: 'Name',
      selector: 'name',
      sortable: true,
      minWidth: '220px',
      cell: row => row.name || '-'
    },
    {
      name: 'Manufacturer',
      selector: 'manufacturer',
      sortable: true,
      minWidth: '200px',
      cell: row => row.manufacturer || '-'
    },
    {
      name: 'Type',
      minWidth: '160px',
      cell: row => safeName(row.medicineType)
    },
    {
      name: 'Drug Class',
      minWidth: '160px',
      cell: row => safeName(row.drugClassification)
    },
    {
      name: 'Dosage Form',
      minWidth: '160px',
      cell: row => safeName(row.dosageForm)
    },
    {
      name: 'Active',
      minWidth: '100px',
      cell: (row) => {
        return row.isActive ? 'Yes' : 'No'
      }
    },
    {
      name: 'Actions',
      allowOverflow: true,
      minWidth: '120px',
      cell: row => (
        <div className='d-flex'>
          <Button.Ripple 
            size='sm' 
            color='primary' 
            className='mr-1' 
            onClick={() => history.push(`/dashboard/medicine/edit/${row.uuid}`)}
          >
            <Edit size={14} />
          </Button.Ripple>
          <Button.Ripple 
            size='sm' 
            color='danger' 
            onClick={() => handleDelete(row.uuid)}
          >
            <Trash2 size={14} />
          </Button.Ripple>
        </div>
      )
    }
  ]

  const CustomHeader = () => {
    return (
      <div className='invoice-list-table-header w-100 mr-1 ml-50 mt-2 mb-75'>
        <Row>
          <Col xl='6' className='d-flex align-items-center p-0'>
            <div className='d-flex align-items-center w-100'>
              <Label for='rows-per-page'>Show</Label>
              <CustomInput
                className='form-control mx-50'
                type='select'
                id='rows-per-page'
                value={limit}
                onChange={e => {
                  setLimit(parseInt(e.currentTarget.value))
                  setOffset(0)
                }}
                style={{
                  width: '5rem',
                  padding: '0 0.8rem',
                  backgroundPosition: 'calc(100% - 3px) 11px, calc(100% - 20px) 13px, 100% 0'
                }}
              >
                <option value='10'>10</option>
                <option value='25'>25</option>
                <option value='50'>50</option>
              </CustomInput>
              <Label for='rows-per-page'>Entries</Label>
            </div>
          </Col>
          <Col xl='6' className='d-flex align-items-sm-center justify-content-lg-end justify-content-start flex-lg-nowrap flex-wrap flex-sm-row flex-column pr-lg-1 p-0 mt-lg-0 mt-1'>
            <div className='d-flex align-items-center mb-sm-0 mb-1 mr-1'>
              <Label className='mb-0' for='search-invoice'>
                Search:
              </Label>
              <Input
                id='search-invoice'
                className='ml-50 w-100'
                type='text'
                placeholder='Search...'
                value={search}
                onChange={e => {
                  setSearch(e.target.value)
                  setOffset(0)
                }}
              />
            </div>
          </Col>
        </Row>
      </div>
    )
  }

  const CustomPagination = useMemo(() => {
    const pageCount = Math.max(1, Math.ceil((total || 0) / limit))
    const currentPage = Math.floor(offset / limit)
    
    return (
      <ReactPaginate
        previousLabel={''}
        nextLabel={''}
        forcePage={currentPage}
        onPageChange={page => setOffset(page.selected * limit)}
        pageCount={pageCount}
        breakLabel='...'
        pageRangeDisplayed={2}
        marginPagesDisplayed={2}
        activeClassName='active'
        pageClassName='page-item'
        breakClassName='page-item'
        nextLinkClassName='page-link'
        pageLinkClassName='page-link'
        nextClassName='page-item next'
        previousClassName='page-item prev'
        previousLinkClassName='page-link'
        breakLinkClassName='page-link'
        containerClassName='pagination react-paginate no-navigation'
      />
    )
  }, [total, limit, offset])

  // Show loading state
  if (loading && data.length === 0) {
    return (
      <div className='d-flex justify-content-center align-items-center' style={{ minHeight: '300px' }}>
        <div className='text-center'>
          <div className='spinner-border text-primary' role='status'>
            <span className='sr-only'>Loading...</span>
          </div>
          <p className='mt-1 mb-0'>Loading medicines...</p>
        </div>
      </div>
    )
  }

  // Show error state
  if (error) {
    return (
      <div className='alert alert-danger m-2'>
        <h4 className='alert-heading'>Error</h4>
        <p>{error || 'Failed to load medicines. Please try again.'}</p>
        <button className='btn btn-primary' onClick={fetchData}>
          Retry
        </button>
      </div>
    )
  }

  // Show empty state
  if (!loading && data.length === 0) {
    return (
      <div className='text-center py-5'>
        <h4>No medicines found</h4>
        <p className='text-muted'>Try adjusting your search or add a new medicine</p>
        <Button.Ripple 
          color='primary' 
          onClick={() => history.push('/dashboard/medicine/create')}
          className='mt-1'
        >
          <Plus size={14} className='mr-50' /> Add New Medicine
        </Button.Ripple>
      </div>
    )
  }

  return (
    <Fragment>
      <Breadcrumbs
        breadCrumbTitle='Medicine'
        breadCrumbParent='Medicine'
        breadCrumbActive='Medicine'
        buttonComponent={(
          <Button.Ripple color='primary' onClick={() => history.push('/dashboard/medicine/create')}>
            <Plus size={14} className='mr-50' /> Add Medicine
          </Button.Ripple>
        )}
      />
      <Card>
        <CardHeader>
          <CardTitle tag='h4'>Medicine</CardTitle>
        </CardHeader>
        <CardBody>
          <div className='react-dataTable'>
            <DataTable
              noHeader
              pagination
              paginationServer
              columns={columns}
              data={Array.isArray(data) ? data : []}
              progressPending={loading}
              paginationTotalRows={total}
              paginationDefaultPage={Math.floor(offset / limit) + 1}
              onChangePage={function(page) { 
                return setOffset((page - 1) * limit) 
              }}
              onChangeRowsPerPage={function(currentRowsPerPage, currentPage) {
                setLimit(currentRowsPerPage)
                setOffset((currentPage - 1) * currentRowsPerPage)
              }}
              sortIcon={<ChevronDown />}
              className='react-dataTable'
              noDataComponent={<div className='py-3 text-center w-100'>There are no records to display</div>}
              subHeader
              subHeaderComponent={<CustomHeader />}
              fixedHeader
              fixedHeaderScrollHeight='400px'
              responsive
              keyField='uuid'
            />
          </div>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default MedicineList

