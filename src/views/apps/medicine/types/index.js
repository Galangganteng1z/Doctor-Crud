// ** React Imports
import { Fragment, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import { ChevronDown, Edit, Trash2, Plus } from 'react-feather'
import DataTable from 'react-data-table-component'

// ** Reactstrap Imports
import { Button, Card, CardBody, CardHeader, CardTitle, Col, CustomInput, Input, Label, Row } from 'reactstrap'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

// ** Custom Components
import Breadcrumbs from '@components/breadcrumbs'

// ** Actions
import { getMedicineTypes, deleteMedicineType, clearNotification } from '@src/store/medicine/actions'

// ** Selectors
import { 
  selectMedicineTypes, 
  selectMedicineTypesLoading, 
  selectMedicineTypesTotal,
  selectMedicineTypeError,
  selectMedicineTypeSuccess
} from '@src/store/medicine/selectors'

const TypesPage = ({ history }) => {
  // ** Hooks
  const dispatch = useDispatch()
  
  // ** State
  const [limit, setLimit] = useState(10)
  const [offset, setOffset] = useState(0)
  const [search, setSearch] = useState('')
  
  // ** Selectors
  const data = useSelector(selectMedicineTypes)
  const loading = useSelector(selectMedicineTypesLoading)
  const total = useSelector(selectMedicineTypesTotal)
  const error = useSelector(selectMedicineTypeError)
  const success = useSelector(selectMedicineTypeSuccess)
  
  // ** Fetch data on mount and when params change
  useEffect(() => {
    const params = { limit, offset, q: search }
    dispatch(getMedicineTypes(params))
  }, [dispatch, limit, offset, search])
  
  // ** Handle delete
  const handleDelete = (uuid) => {
    dispatch(deleteMedicineType(uuid))
  }
  
  // ** Clear notifications
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        dispatch(clearNotification('medicineType'))
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [error, success, dispatch])

  const columns = useMemo(
    () => [
      {
        name: 'Code',
        selector: row => row.code,
        sortable: true,
        minWidth: '150px'
      },
      {
        name: 'Name',
        selector: row => row.name,
        sortable: true,
        minWidth: '200px'
      },
      {
        name: 'Description',
        selector: row => row.description || '-',
        minWidth: '300px'
      },
      {
        name: 'Actions',
        allowOverflow: true,
        cell: row => (
          <div className='d-flex'>
            <Button.Ripple 
              size='sm' 
              color='primary' 
              className='mr-1' 
              onClick={() => history.push(`/dashboard/medicine/types/edit/${row.uuid}`)}
            >
              <Edit size={14} />
            </Button.Ripple>
            <Button.Ripple 
              size='sm' 
              color='danger' 
              onClick={() => handleDelete(row.uuid)}
              disabled={loading}
            >
              <Trash2 size={14} />
            </Button.Ripple>
          </div>
        )
      }
    ],
    [history, loading]
  )

  const CustomHeader = () => (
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
              disabled={loading}
              style={{
                width: '5rem',
                padding: '0 0.8rem',
                backgroundPosition: 'calc(100% - 3px) 11px, calc(100% - 20px) 13px, 100% 0'
              }}
            >
              <option value='10'>10</option>
              <option value='25'>25</option>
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
              disabled={loading}
            />
          </div>
        </Col>
      </Row>
    </div>
  )

  const CustomPagination = () => {
    const pageCount = Math.max(1, Math.ceil(total / limit))
    return (
      <ReactPaginate
        previousLabel={''}
        nextLabel={''}
        pageCount={pageCount}
        activeClassName='active'
        forcePage={Math.floor(offset / limit)}
        onPageChange={page => setOffset(page.selected * limit)}
        pageClassName={'page-item'}
        nextLinkClassName={'page-link'}
        nextClassName={'page-item next'}
        previousClassName={'page-item prev'}
        previousLinkClassName={'page-link'}
        pageLinkClassName={'page-link'}
        containerClassName={'pagination react-paginate justify-content-end my-2 pr-1'}
      />
    )
  }

  return (
    <Fragment>
      <Breadcrumbs
        breadCrumbTitle='Medicine Types'
        breadCrumbParent='Medicine'
        breadCrumbActive='Types'
        buttonComponent={
          <Button.Ripple 
            color='primary' 
            onClick={() => history.push('/dashboard/medicine/types/create')}
            disabled={loading}
          >
            <Plus size={14} className='mr-50' /> Add Type
          </Button.Ripple>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle tag='h4'>Medicine Types</CardTitle>
        </CardHeader>
        <CardBody>
          {/* Success/Error Alerts */}
          {error && (
            <div className='alert alert-danger mb-2'>
              <div className='alert-body'>{error}</div>
            </div>
          )}
          {success && (
            <div className='alert alert-success mb-2'>
              <div className='alert-body'>{success}</div>
            </div>
          )}
          
          <DataTable
            noHeader
            pagination
            subHeader
            responsive
            progressPending={loading}
            paginationServer
            columns={columns}
            sortIcon={<ChevronDown />}
            className='react-dataTable'
            paginationComponent={CustomPagination}
            data={data}
            noDataComponent={
              <div className='py-3 text-center w-100'>
                {loading ? 'Loading...' : 'There are no records to display'}
              </div>
            }
            subHeaderComponent={<CustomHeader />}
          />
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default TypesPage

