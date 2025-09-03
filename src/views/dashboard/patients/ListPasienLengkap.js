import React, { useEffect, useMemo, useState } from 'react'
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
import { Edit2, Trash2, MoreVertical, Eye, ChevronRight, ChevronDown, Plus } from 'react-feather'
import Swal from 'sweetalert2'

// Prefer menggunakan base URL dari environment agar bisa diarahkan ke backend yang benar
// Contoh: REACT_APP_API_BASE_URL=http://localhost:8080
// Default ke environment dev yang Anda berikan bila env tidak tersedia
const API_HOST = process.env.REACT_APP_API_BASE_URL || 'https://api-dev-clinico.bali-nesia.com'
// Endpoint backend yang diminta: /api/v1/patient?limit=5&offset=0
const API_PATH = '/api/v1/patient'
const API_BASE = `${API_HOST}${API_PATH}`
const pageSizeOptions = [5, 10, 25, 50]

function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

const ListPasienLengkap = () => {
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 500)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [expandedIds, setExpandedIds] = useState(new Set())

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / limit)), [total, limit])

  async function fetchPatients({ pageArg = page, limitArg = limit, searchArg = debouncedSearch } = {}) {
    try {
      setLoading(true)
      setError('')
      const offset = Math.max(0, (Number(pageArg) - 1) * Number(limitArg))
      const params = new URLSearchParams({ limit: String(limitArg), offset: String(offset) })
      if (searchArg && searchArg.trim()) {
        // Sertakan beberapa kemungkinan nama parameter pencarian
        params.set('search', searchArg.trim())
        params.append('q', searchArg.trim())
        params.append('keyword', searchArg.trim())
      }
      const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
      const headers = { Accept: 'application/json' }
      if (token) headers.Authorization = `Bearer ${token}`
      const res = await fetch(`${API_BASE}?${params.toString()}`, { headers })
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)

      // Parse JSON dengan aman agar jika server mengembalikan HTML (index.html/404) pesannya jelas
      const raw = await res.text()
      let json
      try {
        json = raw ? JSON.parse(raw) : { data: [], total: 0 }
      } catch (e) {
        const isHtml = /^\s*<!DOCTYPE|<html/i.test(raw)
        let hint
        if (isHtml) {
          hint = 'Server mengembalikan HTML, bukan JSON. Kemungkinan salah URL API atau proxy dev belum diset.'
        } else {
          hint = e.message
        }
        throw new Error(`Invalid JSON response. ${hint}`)
      }
      // Normalisasi bentuk response tanpa nested ternary (hindari lint error)
      function extractArrayFromResponse(payload) {
        // Level 0
        if (Array.isArray(payload)) return payload
        if (Array.isArray(payload?.data)) return payload.data
        if (Array.isArray(payload?.items)) return payload.items
        if (Array.isArray(payload?.content)) return payload.content
        if (Array.isArray(payload?.results)) return payload.results

        // Level 1 (umum: data: { rows | items | content | results | list })
        const container = payload?.data || payload?.result || payload?.payload || payload?.page
        if (container) {
          if (Array.isArray(container)) return container
          if (Array.isArray(container?.rows)) return container.rows
          if (Array.isArray(container?.items)) return container.items
          if (Array.isArray(container?.content)) return container.content
          if (Array.isArray(container?.results)) return container.results
          if (Array.isArray(container?.list)) return container.list
          if (Array.isArray(container?.data)) return container.data
        }
        return []
      }

      function extractTotalFromResponse(payload, itemsFromPayload) {
        const container = payload?.data || payload?.result || payload?.payload || payload?.page
        const candidates = [
          payload?.total,
          payload?.count,
          payload?.totalElements,
          payload?.meta?.total,
          container?.total,
          container?.count,
          container?.totalElements,
          container?.meta?.total
        ]
        for (const candidate of candidates) {
          if (typeof candidate === 'number' && !Number.isNaN(candidate)) return candidate
          if (typeof candidate === 'string' && candidate.trim() !== '' && !Number.isNaN(Number(candidate))) return Number(candidate)
        }
        return Array.isArray(itemsFromPayload) ? itemsFromPayload.length : 0
      }

      const normalizedItems = extractArrayFromResponse(json)
      const normalizedTotal = extractTotalFromResponse(json, normalizedItems)

      // Map field agar kolom tabel terisi meskipun nama field backend berbeda
      const mappedItems = normalizedItems.map(item => {
        const id = item?.id ?? item?.patientId ?? item?.uuid ?? item?.mrn ?? item?.medicalRecordNumber
        const medicalRecordNumber =
          item?.medicalRecordNumber ?? item?.medical_record_number ?? item?.mrn ?? item?.medicalRecordNo ?? item?.no_rekam_medis
        const fullName = item?.fullName ?? item?.fullname ?? item?.name ?? item?.full_name ?? item?.patientName ?? item?.nama_pasien
        const gender = item?.gender ?? item?.sex ?? item?.genderCode ?? item?.jenis_kelamin
        const birthDate = item?.birthDate ?? item?.birth_date ?? item?.dob ?? item?.dateOfBirth ?? item?.tanggal_lahir
        return { id, medicalRecordNumber, fullName, gender, birthDate, _raw: item }
      })

      setItems(mappedItems)
      setTotal(Math.max(0, normalizedTotal))
    } catch (err) {
      setError(err.message || 'Failed to load patients')
      setItems([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPatients({ pageArg: page, limitArg: limit, searchArg: debouncedSearch })
  }, [page, limit, debouncedSearch])

  function handleEdit(id) {
    const row = items.find(r => r.id === id)
    const raw = row?._raw || {}
    
    // Build query params with patient data for edit
    const params = new URLSearchParams()
    
    // Add patient ID for editing
    params.set('id', id)
    
    // Identity fields
    if (raw.ihs || raw.IHS) params.set('ihs', raw.ihs || raw.IHS)
    if (raw.nik || raw.NIK) params.set('nik', raw.nik || raw.NIK)
    if (raw.passport || raw.Passport) params.set('passport', raw.passport || raw.Passport)
    if (raw.familyCard || raw.FamilyCard) params.set('familyCard', raw.familyCard || raw.FamilyCard)
    if (raw.medicalRecordNumber) params.set('medicalRecordNumber', raw.medicalRecordNumber)
    
    // Name fields
    if (raw.fullName || raw.fullname) params.set('fullName', raw.fullName || raw.fullname)
    if (raw.gelarDepan) params.set('gelarDepan', raw.gelarDepan)
    if (raw.gelarBelakang) params.set('gelarBelakang', raw.gelarBelakang)
    
    // Contact fields
    if (raw.phoneNumber) params.set('phoneNumber', raw.phoneNumber)
    if (raw.homeNumber) params.set('homeNumber', raw.homeNumber)
    if (raw.email) params.set('email', raw.email)
    
    // Demography fields
    if (raw.gender) params.set('gender', raw.gender)
    if (raw.birthDate) params.set('birthDate', raw.birthDate)
    if (raw.religion) params.set('religion', raw.religion)
    
    // Address fields
    // Try to normalize address from several possible shapes
    const addressObj =
      raw.address ||
      raw.alamat ||
      (Array.isArray(raw.addresses) ? raw.addresses[0] : undefined) ||
      (raw.patientAddress || raw.patient_address)

    const pickValue = (...candidates) => {
      for (const c of candidates) {
        if (c === undefined || c === null) continue
        const val = typeof c === 'string' ? c : (typeof c === 'number' ? String(c) : undefined)
        if (val && String(val).trim() !== '') return String(val)
      }
      return undefined
    }

    // Country
    const countryName = pickValue(
      raw.country,
      addressObj?.country,
      addressObj?.countryName,
      addressObj?.country_name,
      addressObj?.country?.name
    )
    const countryCode = pickValue(
      raw.countryCode,
      addressObj?.countryCode,
      addressObj?.country_code,
      addressObj?.country?.code,
      raw.countryID,
      addressObj?.countryID,
      addressObj?.country_id
    )
    if (countryName) params.set('country', countryName)
    if (countryCode) params.set('countryCode', countryCode)

    // Province
    const provinceName = pickValue(
      raw.province,
      addressObj?.province,
      addressObj?.provinceName,
      addressObj?.province_name,
      addressObj?.province?.name
    )
    const provinceCode = pickValue(
      raw.provinceCode,
      addressObj?.provinceCode,
      addressObj?.province_code,
      addressObj?.province?.code,
      raw.provinceID,
      addressObj?.provinceID,
      addressObj?.province_id
    )
    if (provinceName) params.set('province', provinceName)
    if (provinceCode) params.set('provinceCode', provinceCode)

    // City
    const cityName = pickValue(
      raw.city,
      addressObj?.city,
      addressObj?.cityName,
      addressObj?.city_name,
      addressObj?.city?.name,
      raw.kota,
      addressObj?.kota
    )
    const cityCode = pickValue(
      raw.cityCode,
      addressObj?.cityCode,
      addressObj?.city_code,
      addressObj?.city?.code,
      raw.cityID,
      addressObj?.cityID,
      addressObj?.city_id
    )
    if (cityName) params.set('city', cityName)
    if (cityCode) params.set('cityCode', cityCode)

    // District
    const districtName = pickValue(
      raw.district,
      addressObj?.district,
      addressObj?.districtName,
      addressObj?.district_name,
      addressObj?.district?.name,
      raw.kecamatan,
      addressObj?.kecamatan
    )
    const districtCode = pickValue(
      raw.districtCode,
      addressObj?.districtCode,
      addressObj?.district_code,
      addressObj?.district?.code,
      raw.districtID,
      addressObj?.districtID,
      addressObj?.district_id
    )
    if (districtName) params.set('district', districtName)
    if (districtCode) params.set('districtCode', districtCode)

    // Village
    const villageName = pickValue(
      raw.village,
      addressObj?.village,
      addressObj?.villageName,
      addressObj?.village_name,
      addressObj?.village?.name,
      raw.kelurahan,
      addressObj?.kelurahan
    )
    const villageCode = pickValue(
      raw.villageCode,
      addressObj?.villageCode,
      addressObj?.village_code,
      addressObj?.village?.code,
      raw.villageID,
      addressObj?.villageID,
      addressObj?.village_id
    )
    if (villageName) params.set('village', villageName)
    if (villageCode) params.set('villageCode', villageCode)

    const postalCode = pickValue(raw.postalCode, addressObj?.postalCode, addressObj?.postal_code)
    const rt = pickValue(raw.rt, addressObj?.rt)
    const rw = pickValue(raw.rw, addressObj?.rw)
    const fullAddress = pickValue(raw.fullAddress, addressObj?.fullAddress, addressObj?.address, addressObj?.alamat_lengkap)
    if (postalCode) params.set('postalCode', postalCode)
    if (rt) params.set('rt', rt)
    if (rw) params.set('rw', rw)
    if (fullAddress) params.set('fullAddress', fullAddress)
    
    // Other fields
    if (raw.maritalStatus) params.set('maritalStatus', raw.maritalStatus)
    if (raw.isMultipleBirth) params.set('isMultipleBirth', raw.isMultipleBirth)
    if (raw.multipleBirth || raw.multipleBirthCount) params.set('multipleBirth', raw.multipleBirth || raw.multipleBirthCount)
    if (raw.isActive !== undefined) params.set('isActive', raw.isActive)
    if (raw.isDeceased) params.set('isDeceased', raw.isDeceased)
    if (raw.deceasedDate) params.set('deceasedDate', raw.deceasedDate)
    
    // Redirect to new patient form with edit data
    window.location.href = `/dashboard/patient/new?${params.toString()}`
  }

  async function handleDelete(id) {
    const result = await Swal.fire({
      icon: 'warning',
      title: 'Delete this patient?',
      text: 'This action cannot be undone.',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#7367f0',
      customClass: {
        confirmButton: 'swal-confirm-gap'
      }
    })
    if (!result.isConfirmed) return
    try {
      setLoading(true)
      const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
      const headers = { Accept: 'application/json' }
      if (token) headers.Authorization = `Bearer ${token}`
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE', headers })
      if (!res.ok) throw new Error(`Delete failed: ${res.status}`)
      await fetchPatients()
      await Swal.fire({ icon: 'success', title: 'Deleted', timer: 1000, showConfirmButton: false })
    } catch (err) {
      await Swal.fire({ icon: 'error', title: 'Delete failed', text: err.message || 'Delete failed' })
    } finally {
      setLoading(false)
    }
  }

  function formatDate(d) {
    try {
      const dt = new Date(d)
      if (Number.isNaN(dt.getTime())) return '-'
      return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    } catch {
      return '-'
    }
  }

  function displayGender(value) {
    const val = (value || '').toString().trim().toUpperCase()
    if (val === 'M' || val === 'MALE' || val === 'L') return 'Men'
    if (val === 'F' || val === 'FEMALE' || val === 'P') return 'Female'
    return value || '-'
  }

  function toggleExpand(id) {
    setExpandedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function humanizeLabel(key) {
    return key
      .toString()
      .replace(/[_-]+/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^\w/, c => c.toUpperCase())
  }

  function renderDetails(row) {
    const raw = row?._raw || {}
    const excludeKeys = new Set(['id', 'patientId', 'uuid', 'mrn', 'medicalRecordNumber', 'medical_record_number', 'medicalRecordNo', 'no_rekam_medis', 'fullName', 'fullname', 'name', 'full_name', 'patientName', 'nama_pasien', 'gender', 'sex', 'genderCode', 'jenis_kelamin', 'birthDate', 'birth_date', 'dob', 'dateOfBirth', 'tanggal_lahir'])
    const entries = Object.entries(raw).filter(([k]) => !excludeKeys.has(k))
    if (entries.length === 0) return <div className="text-muted">No additional details</div>
    return (
      <div className="py-1">
        {entries.map(([k, v]) => (
          <div key={k} className="mb-1">
            <strong>{humanizeLabel(k)}:</strong> {typeof v === 'object' ? JSON.stringify(v) : String(v ?? '-')}
          </div>
        ))}
      </div>
    )
  }

  const pageNumbers = useMemo(() => {
    const maxButtons = 7
    if (totalPages <= maxButtons) return Array.from({ length: totalPages }, (_, i) => i + 1)
    const arr = []
    let start = Math.max(1, page - 3)
    const end = Math.min(totalPages, start + maxButtons - 1)
    start = Math.max(1, end - maxButtons + 1)
    for (let i = start; i <= end; i++) arr.push(i)
    return arr
  }, [page, totalPages])

  return (
    <Card className="shadow-sm">
      <CardHeader className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <CardTitle tag="h4" className="mb-0">Patients</CardTitle>
        <div className="d-flex align-items-center gap-2 flex-grow-1" style={{ maxWidth: '720px' }}>
          <div className="input-group shadow-sm flex-grow-1">
            <span className="input-group-text bg-white border-end-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 21L16.65 16.65" stroke="#9aa0a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#9aa0a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <Input
              className="border-start-0"
              value={search}
              onChange={e => {
                setPage(1)
                setSearch(e.target.value)
              }}
              placeholder="Search by Name / MRN / IHS / NIK / Passport / Family Card"
            />
          </div>
          <Button 
            color="primary" 
            className="btn-add-patient text-nowrap" 
            onClick={() => (window.location.href = '/dashboard/patient/new')}
            style={{ 
              height: '38px', 
              padding: '0.375rem 0.75rem',
              fontSize: '0.875rem'
            }}
          >
            <Plus size={16} className="me-50" /> Add Patient
          </Button>
        </div>
      </CardHeader>

      <CardBody>
        <Row className="mb-2 align-items-center">
          <Col xs="12" md="6" className="mb-1 mb-md-0">
            <div className="text-muted small">Total: {total} record(s)</div>
          </Col>
          <Col xs="12" md="6" className="d-flex justify-content-md-end">
            <div className="d-flex align-items-center gap-2">
              <span className="text-muted small">Rows per page</span>
              <Input
                type="select"
                value={limit}
                onChange={e => {
                  setPage(1)
                  setLimit(Number(e.target.value))
                }}
                style={{ width: 100 }}
              >
                {pageSizeOptions.map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </Input>
            </div>
          </Col>
        </Row>

        <div className="table-responsive">
          <Table hover className="mb-0 align-middle">
            <thead>
              <tr>
                <th style={{ width: '4%' }} />
                <th style={{ width: '22%' }}>Medical Record Number</th>
                <th style={{ width: '34%' }}>Full Name</th>
                <th style={{ width: '14%' }}>Gender</th>
                <th style={{ width: '18%' }}>Birth Date</th>
                <th style={{ width: '12%' }} className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={6} className="text-center py-4">
                    <Spinner size="sm" /> Loading...
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td colSpan={6} className="text-center text-danger py-4">{error}</td>
                </tr>
              )}

              {!loading && !error && items.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4">No data</td>
                </tr>
              )}

              {!loading && !error && items.map(row => (
                <>
                  <tr key={row.id}>
                    <td className="text-center">
                      <Button size="sm" color="link" className="p-0" onClick={() => toggleExpand(row.id)} aria-label="Toggle details">
                        {expandedIds.has(row.id) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </Button>
                    </td>
                    <td className="fw-semibold">{row.medicalRecordNumber || '-'}</td>
                    <td>{row.fullName || '-'}</td>
                    <td>{displayGender(row.gender)}</td>
                    <td>{formatDate(row.birthDate)}</td>
                    <td className="text-end">
                      <UncontrolledDropdown className="d-inline-block">
                        <DropdownToggle tag="button" className="btn btn-sm btn-light">
                          <MoreVertical size={16} />
                        </DropdownToggle>
                        <DropdownMenu end>
                          <DropdownItem onClick={() => toggleExpand(row.id)}>
                            <Eye size={14} className="me-50" /> Details
                          </DropdownItem>
                          <DropdownItem onClick={() => handleEdit(row.id)}>
                            <Edit2 size={14} className="me-50" /> Edit
                          </DropdownItem>
                          <DropdownItem onClick={() => handleDelete(row.id)} className="text-danger">
                            <Trash2 size={14} className="me-50" /> Delete
                          </DropdownItem>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </td>
                  </tr>
                  {expandedIds.has(row.id) && (
                    <tr>
                      <td colSpan={6}>
                        {renderDetails(row)}
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </Table>
        </div>

        <div className="d-flex justify-content-between align-items-center pt-3">
          <div className="text-muted small">
            Page {page} of {totalPages}
          </div>
          <Pagination size="sm" className="mb-0">
            <PaginationItem disabled={page === 1}>
              <PaginationLink first onClick={() => setPage(1)} />
            </PaginationItem>
            <PaginationItem disabled={page === 1}>
              <PaginationLink previous onClick={() => setPage(p => Math.max(1, p - 1))} />
            </PaginationItem>

            {pageNumbers[0] > 1 && (
              <PaginationItem disabled>
                <PaginationLink>...</PaginationLink>
              </PaginationItem>
            )}

            {pageNumbers.map(n => (
              <PaginationItem key={n} active={n === page}>
                <PaginationLink onClick={() => setPage(n)}>{n}</PaginationLink>
              </PaginationItem>
            ))}

            {pageNumbers[pageNumbers.length - 1] < totalPages && (
              <PaginationItem disabled>
                <PaginationLink>...</PaginationLink>
              </PaginationItem>
            )}

            <PaginationItem disabled={page === totalPages}>
              <PaginationLink next onClick={() => setPage(p => Math.min(totalPages, p + 1))} />
            </PaginationItem>
            <PaginationItem disabled={page === totalPages}>
              <PaginationLink last onClick={() => setPage(totalPages)} />
            </PaginationItem>
          </Pagination>
        </div>
      </CardBody>
    </Card>
  )
}

export default ListPasienLengkap