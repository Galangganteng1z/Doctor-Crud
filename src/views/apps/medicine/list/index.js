// ** React Imports
import { Fragment, useEffect, useMemo, useState } from 'react'

// ** Third Party Components
import axios from 'axios'
import ReactPaginate from 'react-paginate'
import { ChevronDown, Edit, Trash2, Plus } from 'react-feather'
import DataTable from 'react-data-table-component'

// ** Reactstrap Imports
import { Button, Card, CardBody, CardHeader, CardTitle, Col, CustomInput, Input, Label, Row } from 'reactstrap'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const MedicineList = ({ history }) => {
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [limit, setLimit] = useState(10)
  const [offset, setOffset] = useState(0)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/api/v1/medicine', { params: { limit, offset, q: search } })
      const payload = res.data && res.data.data ? res.data.data : { data: [], total: 0, limit, offset }
      setData(payload.data || [])
      setTotal(payload.total || 0)
    } catch (err) {
      setData([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [limit, offset, search])

  const handleDelete = async uuid => {
    try {
      await axios.delete(`/api/v1/medicine/detail/${uuid}`)
      fetchData()
    } catch (err) {
      // noop
    }
  }

  const safeName = rel => {
    if (!rel) return '-'
    if (rel.name) return rel.name
    if (rel.display) return rel.display
    if (rel.code) return rel.code
    return '-'
  }

  const columns = useMemo(
    () => [
      {
        name: 'Code',
        selector: row => row.code,
        sortable: true,
        minWidth: '150px'
      },
      {
        name: 'Internal Code',
        selector: row => row.codeInternal,
        sortable: true,
        minWidth: '150px'
      },
      {
        name: 'Name',
        selector: row => row.name,
        sortable: true,
        minWidth: '220px'
      },
      {
        name: 'Manufacturer',
        selector: row => row.manufacturer,
        sortable: true,
        minWidth: '200px'
      },
      {
        name: 'Type',
        selector: row => safeName(row.medicineType),
        minWidth: '160px'
      },
      {
        name: 'Drug Class',
        selector: row => safeName(row.drugClassification),
        minWidth: '160px'
      },
      {
        name: 'Dosage Form',
        selector: row => safeName(row.dosageForm),
        minWidth: '160px'
      },
      {
        name: 'Active',
        selector: row => (row.isActive ? 'Yes' : 'No'),
        minWidth: '100px'
      },
      {
        name: 'Actions',
        allowOverflow: true,
        cell: row => (
          <div className='d-flex'>
            <Button.Ripple size='sm' color='primary' className='mr-1' onClick={() => history.push(`/dashboard/medicine/edit/${row.uuid}`)}>
              <Edit size={14} />
            </Button.Ripple>
            <Button.Ripple size='sm' color='danger' onClick={() => handleDelete(row.uuid)}>
              <Trash2 size={14} />
            </Button.Ripple>
          </div>
        )
      }
    ],    [history]
  )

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
              <Input id='search-invoice' className='ml-50 w-100' type='text' value={search} onChange={e => { setSearch(e.target.value); setOffset(0) }} />
            </div>
            <Button.Ripple color='primary' onClick={() => history.push('/dashboard/medicine/create')}>
              <Plus size={14} className='mr-50' /> Add Medicine
            </Button.Ripple>
          </Col>
        </Row>
      </div>
    )
  }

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
      <Card>
        <CardHeader>
          <CardTitle tag='h4'>Medicine</CardTitle>
        </CardHeader>
        <CardBody>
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
            subHeaderComponent={<CustomHeader />}
          />
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default MedicineList

