import { Fragment, useState, useEffect, memo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Breadcrumbs from '@components/breadcrumbs'
import { Row, Col, Card, Button, Input, Label, Badge, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Modal, ModalHeader, ModalBody, ModalFooter, FormGroup, Form } from 'reactstrap'
import DataTable from 'react-data-table-component'
import { ChevronDown, Plus, MoreVertical, Edit, FileText, Trash, RefreshCcw, RefreshCw } from 'react-feather'
import ReactPaginate from 'react-paginate'
import { useHistory } from 'react-router-dom'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import { getData, inviteMember, resendInviteMember, deleteInviteMember, deleteMember } from '@src/store/members/actions/index.js'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import classnames from 'classnames'
import { useFacility } from '@src/utility/context/FacilityContext'

// Add CSS for rotation animation
const rotationStyle = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`

const Tables = () => {
  const MySwal = withReactContent(Swal)

  // ** Store Vars
  const dispatch = useDispatch()
  const { currentFacility } = useFacility()
  const store = useSelector(state => state.members)  
   
  // ** State  
  const [currentPage, setCurrentPage] = useState(0)
  const [searchValue, setSearchValue] = useState('')
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [filter, setFilter] = useState({})    
  const [formModal, setFormModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [resendingInvitation, setResendingInvitation] = useState(null)
  const [deletingInvitation, setDeletingInvitation] = useState(null)
 
  // ** Get data on mount
  useEffect(() => {
    const filterData  = {
      page: currentPage + 1, // API is 1-based
      limit: rowsPerPage,
      q: searchValue      
    }
    setFilter(filterData)
    dispatch(
      getData({ facilityUUID: currentFacility.uuid, params: filterData})
    )  
  }, [dispatch, currentPage, rowsPerPage, searchValue])
  
  useEffect(() => {    
    if (store.notifySuccessInviteMember) {
      setFormModal(!formModal)
      setIsSubmitting(false) // Re-enable button
      MySwal.fire({
        icon: 'success',
        title: 'Invited!',
        text: 'Invitation have been sent',
        customClass: {
          confirmButton: 'btn btn-success'
        }
      })

      dispatch({ type: 'CLEAR_INVITE_MEMBER' })      
      const filterData  = {
        page: currentPage + 1, // API is 1-based
        limit: rowsPerPage,
        q: searchValue
      }
      setFilter(filterData)
      dispatch(
        getData({ facilityUUID: currentFacility.uuid, params: filterData})
      )  
    }
  }, [store.notifySuccessInviteMember])


  useEffect(() => {    
    if (store.notifyFailedInviteMember) {
      setFormModal(!formModal)
      setIsSubmitting(false) // Re-enable button
      MySwal.fire({
        icon: 'error',
        title: 'Failed to Send Invitation',
        text: 'Invitation failed to send',
        customClass: {
          confirmButton: 'btn btn-outline-danger'
        }
      })

      dispatch({ type: 'CLEAR_INVITE_MEMBER' })      
      const filterData  = {
        page: currentPage + 1, // API is 1-based
        limit: rowsPerPage,
        q: searchValue
      }
      setFilter(filterData)
      dispatch(
        getData({ facilityUUID: currentFacility.uuid, params: filterData})
      )  
    }
  }, [store.notifyFailedInviteMember])

  
  useEffect(() => {    
    if (store.notifySuccessResendInviteMember) {
      setResendingInvitation(null) // Stop rotation animation
      MySwal.fire({
        icon: 'success',
        title: 'Resend Invitation',
        text: 'Invitation have been re-sent',
        customClass: {
          confirmButton: 'btn btn-success'
        }
      })
      dispatch({ type: 'CLEAR_RESEND_INVITE_MEMBER' })      
      const filterData  = {
        page: currentPage + 1, // API is 1-based
        limit: rowsPerPage,
        q: searchValue
      }
      setFilter(filterData)
      dispatch(
        getData({ facilityUUID: currentFacility.uuid, params: filterData})
      )      
    }
  }, [store.notifySuccessResendInviteMember])

  useEffect(() => {    
    if (store.notifySuccessDeleteInviteMember) {
      setDeletingInvitation(null) // Re-enable delete button
      MySwal.fire({
        icon: 'success',
        title: 'Delete Invitation',
        text: 'Invitation have been deleted',
        customClass: {
          confirmButton: 'btn btn-success'
        }
      })

      dispatch({ type: 'CLEAR_DELETE_INVITE_MEMBER' })      
      const filterData  = {
        page: currentPage + 1, // API is 1-based
        limit: rowsPerPage,
        q: searchValue
      }
      setFilter(filterData)
      dispatch(
        getData({ facilityUUID: currentFacility.uuid, params: filterData})
      )    
    }
  }, [store.notifySuccessDeleteInviteMember])

  useEffect(() => {    
    if (store.notifySuccessDeleteMember) {
      setDeletingInvitation(null) // Re-enable delete button
      MySwal.fire({
        icon: 'success',
        title: 'Delete Member',
        text: 'Member have been deleted',
        customClass: {
          confirmButton: 'btn btn-success'
        }
      })

      dispatch({ type: 'CLEAR_DELETE_MEMBER' })      
        const filterData  = {
          page: currentPage + 1, // API is 1-based
          limit: rowsPerPage,
          q: searchValue
        }
        setFilter(filterData)
        dispatch(
          getData({ facilityUUID: currentFacility.uuid, params: filterData})
        )  
    }
  }, [store.notifySuccessDeleteMember])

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


  // ** Forms
  const MemberSchema = yup.object().shape({
    email: yup.string().email().required()
  })

  const { register, errors, handleSubmit, trigger } = useForm({
    resolver: yupResolver(MemberSchema)
  })

  const onSubmit = data => {    
    setIsSubmitting(true) // Disable button and show loading
    const payload = {
      facilityUUID: currentFacility.uuid,
      ...data
    }
    dispatch(inviteMember(payload))        
  }  

  const resendInvitation = invitationUUID => {    
    setResendingInvitation(invitationUUID) // Start rotation animation
    dispatch(resendInviteMember({invitationUUID}))
  }

  const deleteInvitation = invitationUUID => {        
    setDeletingInvitation(invitationUUID) // Disable delete button
    dispatch(deleteInviteMember({invitationUUID}))
  }

  const deleteActiveMember = memberUUID => {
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
        setDeletingInvitation(memberUUID) // Disable delete button
        dispatch(deleteMember({memberUUID, facilityUUID: currentFacility.uuid}))
      }
    })
  }


  const buttonAddRecord = (
    <>
      <Button.Ripple className='md-2' color='primary' onClick={() => setFormModal(!formModal)}>
        <Plus size={15} />
        <span className='align-middle ml-50'>Add Member</span>
      </Button.Ripple>
      <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className='modal-dialog-centered'>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <ModalHeader toggle={() => setFormModal(!formModal)}>Invite New Member</ModalHeader>
          <ModalBody>
            <FormGroup>
              <Label for='email'>Email</Label>
              <Input 
                type='email' 
                id='email'
                name='email' 
                placeholder='Email Address' 
                innerRef={register({ required: true })}
                className={classnames('input-group-merge', {
                  'is-invalid': errors['email']
                })}
                readonly={isSubmitting}
              />
            </FormGroup>         
          </ModalBody>
          <ModalFooter>
            <Button color='primary' type='submit' disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Invitation'}
            </Button>{' '}
          </ModalFooter>
          </Form>
      </Modal>
    </>
    
  )
  
  // ** Function to handle filter
  const handleFilter = e => {
    setSearchValue(e.target.value)
    const filterData = {
      ...filter, 
      q: e.target.value
    }
    setFilter(filterData)
    dispatch(getData({ facilityUUID: currentFacility.uuid, params: filterData}))
  }

  // ** Function to handle Pagination and get data
  const handlePagination = page => {
    setCurrentPage(page.selected) // keep zero-based for pagination UI
    const filterData = {
      ...filter, 
      page: page.selected + 1 // convert to 1-based for API
    }
    setFilter(filterData)
    dispatch(getData({ facilityUUID: currentFacility.uuid, params: filterData}))
  }

  // ** Function to handle per page
  const handlePerPage = e => {
    const filterData = {
      ...filter, 
      limit: parseInt(e.target.value)
    }
    setFilter(filterData)
    dispatch(getData({ facilityUUID: currentFacility.uuid, params: filterData}))
    setRowsPerPage(parseInt(e.target.value))
  }

  const columns = [    
    {
      name: 'Email',
      selector: 'email',
      sortable: true,
      minWidth: '190px',     
      cell: row => (
        <div className='d-flex align-items-center'>          
          <div className='user-info text-truncate'>
            <span className='d-block font-weight-bold text-truncate'>
              {row.email} 
              { row.tipe === 'invitation' ? <Badge className='ml-1' color='light-warning'>Waiting for response</Badge> : <></>}
            </span> 
            <small>{row.name}</small>
          </div>
        </div>
      )
    },    
    {
      name: 'Actions',
      allowOverflow: true,
      cell: row => {

        switch (row.tipe) {
          case 'user':
            return (
              <div className='d-flex'>                      
                <Trash 
                  size={15} 
                  className='mr-1'
                  onClick={() => { deleteActiveMember(row.uuid) }}
                  style={{
                    opacity: deletingInvitation === row.uuid ? 0.5 : 1,
                    cursor: deletingInvitation === row.uuid ? 'not-allowed' : 'pointer',
                    pointerEvents: deletingInvitation === row.uuid ? 'none' : 'auto'
                  }}
                />
              </div>
            )
          case 'invitation':
            return (
              <div className='d-flex'>                      
                <Trash 
                  size={15} 
                  className='mr-1'
                  onClick={() => { deleteInvitation(row.uuid) }}
                  style={{
                    opacity: deletingInvitation === row.uuid ? 0.5 : 1,
                    cursor: deletingInvitation === row.uuid ? 'not-allowed' : 'pointer',
                    pointerEvents: deletingInvitation === row.uuid ? 'none' : 'auto'
                  }}
                />
                <RefreshCw 
                  size={15} 
                  onClick={() => { resendInvitation(row.uuid) }}
                  className={resendingInvitation === row.uuid ? 'rotating' : ''}
                  style={{
                    animation: resendingInvitation === row.uuid ? 'spin 1s linear infinite' : 'none',
                    cursor: 'pointer'
                  }}
                />
              </div>
            )
        }
      }
    }
  ]
  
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
      <style>{rotationStyle}</style>
      <Breadcrumbs breadCrumbTitle='Members' breadCrumbParent='Organization' breadCrumbActive='Members' buttonComponent={buttonAddRecord}/>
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
              </Col>              
            </Row>         

            <DataTable
              noHeader
              pagination              
              paginationServer
              className='react-dataTable'
              columns={columns}
              expandOnRowClicked
              sortIcon={<ChevronDown size={10} />}
              paginationComponent={CustomPagination}              
              data={store.allData}
            />
          </Card>
        </Col>       
      </Row>
    </Fragment>
  )
}

export default memo(Tables)
