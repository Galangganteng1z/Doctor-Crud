// ** React Imports
import { Fragment, useEffect, useMemo, useState } from 'react'

// ** Third Party Components
import axios from 'axios'
import { ChevronDown, Edit, Trash2, Plus, X } from 'react-feather'
import DataTable from 'react-data-table-component'

// ** Reactstrap Imports
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Form, FormGroup, Input, Label, Modal, ModalBody, ModalHeader, Row } from 'reactstrap'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const ClassificationsPage = () => {
  const [data, setData] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ code: '', name: '' })

  const toggle = () => setModalOpen(!modalOpen)

  const fetchData = async () => {
    try {
      const res = await axios.get('/api/v1/medicine/classifications')
      setData((res.data && res.data.data) || [])
    } catch (e) {
      setData([])
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const startCreate = () => {
    setEditing(null)
    setForm({ code: '', name: '' })
    setModalOpen(true)
  }

  const startEdit = row => {
    setEditing(row)
    setForm({ code: row.code || '', name: row.name || '' })
    setModalOpen(true)
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      if (editing) {
        await axios.put(`/api/v1/medicine/classifications/${editing.uuid}`, form)
      } else {
        await axios.post('/api/v1/medicine/classifications', form)
      }
      setModalOpen(false)
      fetchData()
    } catch (err) {
      // noop
    }
  }

  const handleDelete = async uuid => {
    try {
      await axios.delete(`/api/v1/medicine/classifications/${uuid}`)
      fetchData()
    } catch (err) {
      // noop
    }
  }

  const columns = useMemo(
    () => [
      { name: 'Code', selector: row => row.code, sortable: true },
      { name: 'Name', selector: row => row.name, sortable: true },
      {
        name: 'Actions',
        cell: row => (
          <div className='d-flex'>
            <Button.Ripple size='sm' color='primary' className='mr-1' onClick={() => startEdit(row)}>
              <Edit size={14} />
            </Button.Ripple>
            <Button.Ripple size='sm' color='danger' onClick={() => handleDelete(row.uuid)}>
              <Trash2 size={14} />
            </Button.Ripple>
          </div>
        )
      }
    ],
    []
  )

  return (
    <Fragment>
      <Card>
        <CardHeader className='d-flex justify-content-between align-items-center'>
          <CardTitle tag='h4' className='mb-0'>Drug Classifications</CardTitle>
          <Button.Ripple color='primary' onClick={startCreate}>
            <Plus size={14} className='mr-50' /> Add Classification
          </Button.Ripple>
        </CardHeader>
        <CardBody>
          <DataTable noHeader columns={columns} data={data} sortIcon={<ChevronDown />} className='react-dataTable' />
        </CardBody>
      </Card>

      <Modal isOpen={modalOpen} toggle={toggle} backdrop='static'>
        <ModalHeader toggle={toggle} close={<X className='cursor-pointer' size={15} onClick={toggle} />}>
          {editing ? 'Edit Classification' : 'Create Classification'}
        </ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md='6'>
                <FormGroup>
                  <Label for='code'>Code</Label>
                  <Input id='code' name='code' value={form.code} onChange={handleChange} required />
                </FormGroup>
              </Col>
              <Col md='6'>
                <FormGroup>
                  <Label for='name'>Name</Label>
                  <Input id='name' name='name' value={form.name} onChange={handleChange} required />
                </FormGroup>
              </Col>
            </Row>
            <div className='mt-2'>
              <Button.Ripple color='primary' type='submit' className='mr-1'>Save</Button.Ripple>
              <Button.Ripple color='secondary' type='button' outline onClick={toggle}>Cancel</Button.Ripple>
            </div>
          </Form>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default ClassificationsPage

