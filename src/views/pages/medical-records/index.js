import { Fragment, useState, useEffect, memo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Breadcrumbs from '@components/breadcrumbs'
import { Row, Col, Card, Button, Input, Label, Badge, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap'
import DataTable from 'react-data-table-component'
import ExpandableTable from '@src/views/tables/data-tables/data.js'
import { ChevronDown, Plus, MoreVertical, Edit, FileText, Archive, Trash } from 'react-feather'
import ReactPaginate from 'react-paginate'
import Avatar from '@components/avatar'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import { getData } from '@src/views/tables/data-tables/store/actions/index.js'

const Tables = () => {
   // ** Store Vars
   const dispatch = useDispatch()
   const store = useSelector(state => state.dataTables)

   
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
        perPage: rowsPerPage,
        q: searchValue
      })
    )
  }, [dispatch, currentPage, rowsPerPage, searchValue])
  

  // ** Function to handle Modal toggle
  const handleModal = () => setModal(!modal)


  // ** Function to handle filter
  const handleFilter = e => {
    setSearchValue(e.target.value)

    dispatch(
      getData({
        page: currentPage,
        perPage: rowsPerPage,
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
        perPage: rowsPerPage,
        q: searchValue
      })
    )
  }


   // ** Function to handle per page
   const handlePerPage = e => {
    dispatch(
      getData({
        page: currentPage,
        perPage: parseInt(e.target.value),
        q: searchValue
      })
    )
    setRowsPerPage(parseInt(e.target.value))
  }

  const states = ['success', 'danger', 'warning', 'info', 'dark', 'primary', 'secondary']

  const status = {
    1: { title: 'Current', color: 'light-primary' },
    2: { title: 'Professional', color: 'light-success' },
    3: { title: 'Rejected', color: 'light-danger' },
    4: { title: 'Resigned', color: 'light-warning' },
    5: { title: 'Applied', color: 'light-info' }
  }

  const columns = [
    {
      name: 'Medical Record Number',
      selector: 'email',
      sortable: true,
      minWidth: '250px'
    },
    {
      name: 'Patient',
      selector: 'patient',
      sortable: true,
      minWidth: '200px',
      cell: row => (
        <div className='d-flex align-items-center'>          
          <div className='user-info text-truncate'>
            <span className='d-block font-weight-bold text-truncate'>{row.full_name}</span>
            <small>{row.post}</small>
          </div>
        </div>
      )
    },
    {
      name: 'Doctor',
      selector: 'doctor',
      sortable: true,
      minWidth: '200px',
      cell: row => (
        <div className='d-flex align-items-center'>          
          <div className='user-info text-truncate'>
            <span className='d-block font-weight-bold text-truncate'>{row.full_name}</span>
            <small>{row.post}</small>
          </div>
        </div>
      )
    },    
    {
      name: 'Registration',
      selector: 'start_date',
      sortable: true,
      minWidth: '150px'
    },   
    {
      name: 'Status',
      selector: 'status',
      sortable: true,
      minWidth: '120px',
      cell: row => {
        return (
          <Badge color={status[row.status].color} pill>
            {status[row.status].title}
          </Badge>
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
                <DropdownItem tag='a' href='/' className='w-100' onClick={e => e.preventDefault()}>
                  <FileText size={15} />
                  <span className='align-middle ml-50'>Details</span>
                </DropdownItem>                
                <DropdownItem tag='a' href='/' className='w-100' onClick={e => e.preventDefault()}>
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

  // ** Custom Pagination
  const CustomPagination = () => {
    const count = Number((store.total / rowsPerPage).toFixed(0))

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

  const buttonAddRecord = (
    <Button.Ripple className='md-2' color='primary' onClick={handleModal}>
      <Plus size={15} />
      <span className='align-middle ml-50'>Add Medical Record</span>
    </Button.Ripple>
  )

  // ** Table data to render
  const dataToRender = () => {
    const filters = {
      q: searchValue
    }

    const isFiltered = Object.keys(filters).some(function (k) {
      return filters[k].length > 0
    })

    console.log(store.allData)

    if (store.data.length > 0) {
      console.log('A')
      return store.data
    } else if (store.data.length === 0 && isFiltered) {
      console.log('B')
      return []
    } else {
      console.log('C')
      console.log(rowsPerPage)
      return store.allData.slice(0, rowsPerPage)
    }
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
              data={dataToRender()}
            />
          </Card>
        </Col>       
      </Row>
    </Fragment>
  )
}

export default memo(Tables)
