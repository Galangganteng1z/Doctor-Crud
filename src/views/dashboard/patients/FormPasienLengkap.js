import React, { useEffect, useState } from 'react'
import {
  Card, CardHeader, CardBody, CardTitle, Form,
  Row, Col, FormGroup, Label, Input, Button
} from 'reactstrap'
import Swal from 'sweetalert2'

// Samakan base URL dengan list pasien
const API_HOST = process.env.REACT_APP_API_BASE_URL || 'https://api-dev-clinico.bali-nesia.com'
const API_CREATE_PATH = '/api/v1/patient'
const API_CREATE_URL = `${API_HOST}${API_CREATE_PATH}`

const FormPasienLengkap = () => {
  const defaultForm = {
    ihs: '',
    nik: '',
    passport: '',
    familyCard: '',
    medicalRecordNumber: '',
    fullname: '',
    gelarDepan: '',
    gelarBelakang: '',
    phoneNumber: '',
    homeNumber: '',
    email: '',
    gender: '',
    birthDate: '',
    religion: '',
    isDeceased: false,
    deceasedDate: '',
    country: '',
    province: '',
    city: '',
    district: '',
    village: '',
    postalCode: '',
    rt: '',
    rw: '',
    fullAddress: '',
    maritalStatus: '',
    isMultipleBirth: false,
    multipleBirthCount: '',
    isActive: true
  }

  const [form, setForm] = useState(defaultForm)
  const [isEditMode, setIsEditMode] = useState(false)
  const [editId, setEditId] = useState(null)

  // Area master data
  const [countries, setCountries] = useState([])
  const [provinces, setProvinces] = useState([])
  const [cities, setCities] = useState([])
  const [districts, setDistricts] = useState([])
  const [villages, setVillages] = useState([])

  const [selectedCountry, setSelectedCountry] = useState(null)
  const [selectedProvince, setSelectedProvince] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null)
  const [selectedDistrict, setSelectedDistrict] = useState(null)
  const [selectedVillage, setSelectedVillage] = useState(null)

  // Keep initial area params from URL so we can preselect without forcing user to re-enter
  const [initialAreaParams, setInitialAreaParams] = useState({
    countryCode: '',
    countryName: '',
    provinceCode: '',
    provinceName: '',
    cityCode: '',
    cityName: '',
    districtCode: '',
    districtName: '',
    villageCode: '',
    villageName: ''
  })

  async function fetchAreas({ type, codeLike }) {
    try {
      const params = new URLSearchParams({ area_type: type })
      if (codeLike) params.set('code_like', codeLike)
      const url = `${API_HOST}/api/v1/areas?${params.toString()}`
      console.log(`Fetching ${type} areas from:`, url) // Debug log
      const res = await fetch(url, { headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(`Areas fetch failed: ${res.status}`)
      const raw = await res.text()
      const json = raw ? JSON.parse(raw) : { data: [] }
      const result = Array.isArray(json?.data) ? json.data : []
      console.log(`Fetched ${type} areas:`, result.length, 'items') // Debug log
      return result
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to fetch areas', type, e)
      return []
    }
  }

  // Function to get URL parameters
  function getUrlParams() {
    const urlParams = new URLSearchParams(window.location.search)
    const params = {}
    for (const [key, value] of urlParams.entries()) {
      params[key] = value
    }
    return params
  }

  // Function to populate form from URL parameters (edit mode)
  function populateFormFromParams() {
    const params = getUrlParams()
    if (Object.keys(params).length === 0) return

    console.log('Edit mode - URL params:', params) // Debug log
    setIsEditMode(true)
    
    // Populate form fields
    const editForm = { ...defaultForm }
    
    // Identity fields
    if (params.ihs) editForm.ihs = params.ihs
    if (params.nik) editForm.nik = params.nik
    if (params.passport) editForm.passport = params.passport
    if (params.familyCard) editForm.familyCard = params.familyCard
    if (params.medicalRecordNumber) editForm.medicalRecordNumber = params.medicalRecordNumber
    
    // Name fields
    if (params.fullName) editForm.fullname = params.fullName
    if (params.gelarDepan) editForm.gelarDepan = params.gelarDepan
    if (params.gelarBelakang) editForm.gelarBelakang = params.gelarBelakang
    
    // Contact fields
    if (params.phoneNumber) editForm.phoneNumber = params.phoneNumber
    if (params.homeNumber) editForm.homeNumber = params.homeNumber
    if (params.email) editForm.email = params.email
    
    // Demography fields
    if (params.gender) editForm.gender = params.gender
    if (params.birthDate) editForm.birthDate = params.birthDate
    if (params.religion) editForm.religion = params.religion
    
    // Address fields
    if (params.country) editForm.country = params.country
    if (params.province) editForm.province = params.province
    if (params.city) editForm.city = params.city
    if (params.district) editForm.district = params.district
    if (params.village) editForm.village = params.village
    if (params.postalCode) editForm.postalCode = params.postalCode
    if (params.rt) editForm.rt = params.rt
    if (params.rw) editForm.rw = params.rw
    if (params.fullAddress) editForm.fullAddress = params.fullAddress
    
    // Other fields
    if (params.maritalStatus) editForm.maritalStatus = params.maritalStatus
    if (params.isMultipleBirth) editForm.isMultipleBirth = params.isMultipleBirth === 'true'
    if (params.multipleBirth) editForm.multipleBirthCount = params.multipleBirth
    if (params.isActive !== undefined) editForm.isActive = params.isActive === 'true'
    if (params.isDeceased) editForm.isDeceased = params.isDeceased === 'true'
    if (params.deceasedDate) editForm.deceasedDate = params.deceasedDate

    setForm(editForm)
    
    // Set edit ID if available
    if (params.id) setEditId(params.id)

    // Store initial area codes and names (for preserving selections)
    const areaParams = {
      countryCode: params.countryCode || '',
      countryName: params.country || '',
      provinceCode: params.provinceCode || '',
      provinceName: params.province || '',
      cityCode: params.cityCode || '',
      cityName: params.city || '',
      districtCode: params.districtCode || '',
      districtName: params.district || '',
      villageCode: params.villageCode || '',
      villageName: params.village || ''
    }
    console.log('Initial area params:', areaParams) // Debug log
    setInitialAreaParams(areaParams)
  }

  // Preselect area values from initial codes once lists are ready (non-blocking, preserves values during edit)
  useEffect(() => {
    if (!isEditMode) return
    console.log('Country preselection:', { 
      countryCode: initialAreaParams.countryCode, 
      countryName: initialAreaParams.countryName, 
      countriesLength: countries.length 
    })
    
    if (initialAreaParams.countryCode || initialAreaParams.countryName) {
      let found = null
      
      // Try to find by code first
      if (initialAreaParams.countryCode) {
        found = countries.find(c => c.code === initialAreaParams.countryCode)
      }
      
      // If not found by code, try to find by name
      if (!found && initialAreaParams.countryName) {
        found = countries.find(c => c.name?.toLowerCase() === initialAreaParams.countryName.toLowerCase())
      }
      
      if (found) {
        console.log('Found country in list:', found)
        setSelectedCountry(found)
        setForm(prev => ({ ...prev, country: found.name }))
      } else if (initialAreaParams.countryName) {
        // Create a fallback country option if not found in API
        const fallbackCountry = { 
          code: initialAreaParams.countryCode || `FALLBACK_${Date.now()}`, 
          name: initialAreaParams.countryName 
        }
        console.log('Creating fallback country:', fallbackCountry)
        setCountries(prev => [...prev, fallbackCountry])
        setSelectedCountry(fallbackCountry)
        setForm(prev => ({ ...prev, country: initialAreaParams.countryName }))
      }
    }
  }, [isEditMode, countries, initialAreaParams.countryCode, initialAreaParams.countryName])

  useEffect(() => {
    if (!isEditMode) return
    console.log('Province preselection:', { 
      provinceCode: initialAreaParams.provinceCode, 
      provinceName: initialAreaParams.provinceName, 
      provincesLength: provinces.length 
    })
    
    if (initialAreaParams.provinceCode || initialAreaParams.provinceName) {
      let found = null
      
      // Try to find by code first
      if (initialAreaParams.provinceCode) {
        found = provinces.find(p => p.code === initialAreaParams.provinceCode)
      }
      
      // If not found by code, try to find by name
      if (!found && initialAreaParams.provinceName) {
        found = provinces.find(p => p.name?.toLowerCase() === initialAreaParams.provinceName.toLowerCase())
      }
      
      if (found) {
        console.log('Found province in list:', found)
        setSelectedProvince(found)
        setForm(prev => ({ ...prev, province: found.name }))
      } else if (initialAreaParams.provinceName) {
        // Create a fallback province option if not found in API
        const fallbackProvince = { 
          code: initialAreaParams.provinceCode || `FALLBACK_${Date.now()}`, 
          name: initialAreaParams.provinceName 
        }
        console.log('Creating fallback province:', fallbackProvince)
        setProvinces(prev => [...prev, fallbackProvince])
        setSelectedProvince(fallbackProvince)
        setForm(prev => ({ ...prev, province: initialAreaParams.provinceName }))
      }
    }
  }, [isEditMode, provinces, initialAreaParams.provinceCode, initialAreaParams.provinceName])

  useEffect(() => {
    if (!isEditMode) return
    if (initialAreaParams.cityCode) {
      const found = cities.find(c => c.code === initialAreaParams.cityCode)
      if (found) {
        setSelectedCity(found)
        setForm(prev => ({ ...prev, city: found.name }))
      } else if (initialAreaParams.cityName) {
        setCities(prev => [...prev, { code: initialAreaParams.cityCode, name: initialAreaParams.cityName }])
        setSelectedCity({ code: initialAreaParams.cityCode, name: initialAreaParams.cityName })
        setForm(prev => ({ ...prev, city: initialAreaParams.cityName }))
      }
    }
  }, [isEditMode, cities, initialAreaParams.cityCode, initialAreaParams.cityName])

  useEffect(() => {
    if (!isEditMode) return
    if (initialAreaParams.districtCode) {
      const found = districts.find(d => d.code === initialAreaParams.districtCode)
      if (found) {
        setSelectedDistrict(found)
        setForm(prev => ({ ...prev, district: found.name }))
      } else if (initialAreaParams.districtName) {
        setDistricts(prev => [...prev, { code: initialAreaParams.districtCode, name: initialAreaParams.districtName }])
        setSelectedDistrict({ code: initialAreaParams.districtCode, name: initialAreaParams.districtName })
        setForm(prev => ({ ...prev, district: initialAreaParams.districtName }))
      }
    }
  }, [isEditMode, districts, initialAreaParams.districtCode, initialAreaParams.districtName])

  useEffect(() => {
    if (!isEditMode) return
    if (initialAreaParams.villageCode) {
      const found = villages.find(v => v.code === initialAreaParams.villageCode)
      if (found) {
        setSelectedVillage(found)
        setForm(prev => ({ ...prev, village: found.name }))
      } else if (initialAreaParams.villageName) {
        setVillages(prev => [...prev, { code: initialAreaParams.villageCode, name: initialAreaParams.villageName }])
        setSelectedVillage({ code: initialAreaParams.villageCode, name: initialAreaParams.villageName })
        setForm(prev => ({ ...prev, village: initialAreaParams.villageName }))
      }
    }
  }, [isEditMode, villages, initialAreaParams.villageCode, initialAreaParams.villageName])

  // Load form data from URL parameters on component mount
  useEffect(() => {
    populateFormFromParams()
  }, [])

  // Trigger preloading of lower levels by selectedProvince/City/District cascade
  // (effects below already handle fetching when a parent selection is set)

  // Test API function - you can call this manually to test
  const testAreasAPI = async () => {
    console.log('=== TESTING AREAS API ===')
    const types = ['country', 'province']
    for (const type of types) {
      try {
        const url = `${API_HOST}/api/v1/areas?area_type=${type}`
        console.log(`Testing ${type} API:`, url)
        const res = await fetch(url, { headers: { Accept: 'application/json' } })
        console.log(`${type} Response status:`, res.status)
        const text = await res.text()
        console.log(`${type} Response text:`, `${text.substring(0, 200)}...`)
        if (res.ok) {
          const json = JSON.parse(text)
          console.log(`${type} JSON structure:`, Object.keys(json))
          console.log(`${type} Data:`, json.data?.slice(0, 3) || 'No data array')
        }
      } catch (e) {
        console.error(`${type} API Error:`, e)
      }
    }
    console.log('=== END TESTING ===')
  }

  // Add to window for manual testing
  if (typeof window !== 'undefined') {
    window.testAreasAPI = testAreasAPI
  }

  // Fallback data if API is not available
  const fallbackCountries = [
    { code: 'ID', name: 'Indonesia' },
    { code: 'MY', name: 'Malaysia' },
    { code: 'SG', name: 'Singapore' },
    { code: 'US', name: 'United States' }
  ]

  const fallbackProvinces = [
    { code: '11', name: 'Aceh' },
    { code: '12', name: 'Sumatera Utara' },
    { code: '13', name: 'Sumatera Barat' },
    { code: '14', name: 'Riau' },
    { code: '15', name: 'Jambi' },
    { code: '16', name: 'Sumatera Selatan' },
    { code: '17', name: 'Bengkulu' },
    { code: '18', name: 'Lampung' },
    { code: '19', name: 'Kepulauan Bangka Belitung' },
    { code: '21', name: 'Kepulauan Riau' },
    { code: '31', name: 'DKI Jakarta' },
    { code: '32', name: 'Jawa Barat' },
    { code: '33', name: 'Jawa Tengah' },
    { code: '34', name: 'DI Yogyakarta' },
    { code: '35', name: 'Jawa Timur' },
    { code: '36', name: 'Banten' },
    { code: '51', name: 'Bali' },
    { code: '52', name: 'Nusa Tenggara Barat' },
    { code: '53', name: 'Nusa Tenggara Timur' },
    { code: '61', name: 'Kalimantan Barat' },
    { code: '62', name: 'Kalimantan Tengah' },
    { code: '63', name: 'Kalimantan Selatan' },
    { code: '64', name: 'Kalimantan Timur' },
    { code: '65', name: 'Kalimantan Utara' },
    { code: '71', name: 'Sulawesi Utara' },
    { code: '72', name: 'Sulawesi Tengah' },
    { code: '73', name: 'Sulawesi Selatan' },
    { code: '74', name: 'Sulawesi Tenggara' },
    { code: '75', name: 'Gorontalo' },
    { code: '76', name: 'Sulawesi Barat' },
    { code: '81', name: 'Maluku' },
    { code: '82', name: 'Maluku Utara' },
    { code: '91', name: 'Papua Barat' },
    { code: '94', name: 'Papua' }
  ]

  // Load initial lists
  useEffect(() => {
    console.log('=== LOADING INITIAL AREA DATA ===')
    
    // Countries (optional, can be large)
    fetchAreas({ type: 'country' }).then(data => {
      console.log('Countries API response:', data.length, 'items')
      if (data.length === 0) {
        console.log('Using fallback countries data')
        setCountries(fallbackCountries)
      } else {
        // Add default Indonesia if not present
        const hasIndonesia = data.some(c => c.name?.toLowerCase().includes('indonesia'))
        if (!hasIndonesia) {
          data.unshift({ code: 'ID', name: 'Indonesia' })
        }
        console.log('Final countries data:', data.length, 'items')
        setCountries(data)
      }
    })
    
    // Provinces (Indonesia provinces as per BE)
    fetchAreas({ type: 'province' }).then(data => {
      console.log('Provinces API response:', data.length, 'items')
      if (data.length === 0) {
        console.log('Using fallback provinces data')
        setProvinces(fallbackProvinces)
      } else {
        console.log('Using API provinces data')
        setProvinces(data)
      }
    })
    
    console.log('=== END LOADING INITIAL DATA ===')
  }, [])

  // Cascade: province -> cities
  useEffect(() => {
    if (!selectedProvince && !(isEditMode && initialAreaParams.provinceCode)) {
      setCities([])
      setSelectedCity(null)
      return
    }
    const provinceCode = selectedProvince?.code || initialAreaParams.provinceCode
    if (provinceCode) {
      fetchAreas({ type: 'city', codeLike: provinceCode }).then(data => {
        setCities(data)
        // Don't reset selectedCity if we're in edit mode and have initial data
        if (!isEditMode || !initialAreaParams.cityCode) {
          setSelectedCity(null)
        }
        if (!isEditMode) {
          setDistricts([])
          setVillages([])
        }
      })
    }
  }, [selectedProvince, isEditMode, initialAreaParams.provinceCode, initialAreaParams.cityCode])

  // Cascade: city -> districts
  useEffect(() => {
    if (!selectedCity && !(isEditMode && initialAreaParams.cityCode)) {
      setDistricts([])
      setSelectedDistrict(null)
      return
    }
    const cityCode = selectedCity?.code || initialAreaParams.cityCode
    if (cityCode) {
      fetchAreas({ type: 'district', codeLike: cityCode }).then(data => {
        setDistricts(data)
        // Don't reset selectedDistrict if we're in edit mode and have initial data
        if (!isEditMode || !initialAreaParams.districtCode) {
          setSelectedDistrict(null)
        }
        if (!isEditMode) {
          setVillages([])
        }
      })
    }
  }, [selectedCity, isEditMode, initialAreaParams.cityCode, initialAreaParams.districtCode])

  // Cascade: district -> villages
  useEffect(() => {
    if (!selectedDistrict && !(isEditMode && initialAreaParams.districtCode)) {
      setVillages([])
      setSelectedVillage(null)
      return
    }
    const districtCode = selectedDistrict?.code || initialAreaParams.districtCode
    if (districtCode) {
      fetchAreas({ type: 'village', codeLike: districtCode }).then(data => {
        setVillages(data)
        // Don't reset selectedVillage if we're in edit mode and have initial data
        if (!isEditMode || !initialAreaParams.villageCode) {
          setSelectedVillage(null)
        }
      })
    }
  }, [selectedDistrict, isEditMode, initialAreaParams.districtCode, initialAreaParams.villageCode])

  const handleChange = e => {
  const { name, value, type, checked } = e.target

  const numericFields = ['phoneNumber', 'homeNumber']
  if (numericFields.includes(name)) {
    if (!/^\d*$/.test(value)) return 
  }

  setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
}

  const handleSubmit = async e => {
    e.preventDefault()

    if (form.fullname.trim().length < 3) {
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Fullname harus minimal 3 karakter!',
        confirmButtonColor: '#7367f0'
      })
      return
    }

    if (form.email && !/\S+@\S+\.\S+/.test(String(form.email))) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Email!',
        text: 'Format email tidak valid.',
        confirmButtonColor: '#7367f0'
      })
      return
    }

    // Build payload (sertakan beberapa alias field yang umum dipakai backend)
    // Format tanggal sesuai BE: 2006-01-02T15:04:05Z07:00
    const toIsoDate = d => (d ? `${d}T00:00:00Z` : undefined)

    const payload = {
      // Identity
      ihs: form.ihs || undefined,
      nik: form.nik || undefined,
      passport: form.passport || undefined,
      familyCard: form.familyCard || undefined,
      // Name
      fullName: form.fullname,
      fullname: form.fullname,
      gelarDepan: form.gelarDepan || undefined,
      gelarBelakang: form.gelarBelakang || undefined,
      // Contact
      phoneNumber: form.phoneNumber,
      homeNumber: form.homeNumber || undefined,
      email: form.email || undefined,
      // Demography
      gender: form.gender,
      birthDate: toIsoDate(form.birthDate),
      religion: form.religion,
      // Deceased
      isDeceased: form.isDeceased,
      deceasedDate: toIsoDate(form.deceasedDate || ''),
      // Address
      address: {
        country: isEditMode && !selectedCountry && initialAreaParams.countryName ? initialAreaParams.countryName : selectedCountry?.name || form.country || undefined,
        province: isEditMode && !selectedProvince && initialAreaParams.provinceName ? initialAreaParams.provinceName : selectedProvince?.name || form.province || undefined,
        city: isEditMode && !selectedCity && initialAreaParams.cityName ? initialAreaParams.cityName : selectedCity?.name || form.city || undefined,
        district: isEditMode && !selectedDistrict && initialAreaParams.districtName ? initialAreaParams.districtName : selectedDistrict?.name || form.district || undefined,
        village: isEditMode && !selectedVillage && initialAreaParams.villageName ? initialAreaParams.villageName : selectedVillage?.name || form.village || undefined,
        postalCode: form.postalCode || undefined,
        rt: form.rt || undefined,
        rw: form.rw || undefined
      },
      // IDs for address hierarchy (optional, if BE uses these)
      countryID: selectedCountry?.id,
      provinceID: selectedProvince?.id,
      cityID: selectedCity?.id,
      districtID: selectedDistrict?.id,
      villageID: selectedVillage?.id,
      // Marital & birth info
      maritalStatus: form.maritalStatus || undefined,
      isMultipleBirth: form.isMultipleBirth,
      multipleBirthCount: form.isMultipleBirth ? Number(form.multipleBirthCount || 0) : undefined,
      isActive: form.isActive
    }

    // Kirim
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
      const headers = { 'Content-Type': 'application/json', Accept: 'application/json' }
      if (token) headers.Authorization = `Bearer ${token}`

      let res
      if (isEditMode && editId) {
        const updateUrl = `${API_HOST}${API_CREATE_PATH}/${editId}`
        res = await fetch(updateUrl, { method: 'PUT', headers, body: JSON.stringify(payload) })
      } else {
        res = await fetch(API_CREATE_URL, { method: 'POST', headers, body: JSON.stringify(payload) })
      }

      if (!res.ok) {
        const text = await res.text()
        throw new Error(`${isEditMode ? 'Update' : 'Create'} failed: ${res.status} ${text}`)
      }
      await Swal.fire({ icon: 'success', title: 'Saved', text: `Data pasien berhasil ${isEditMode ? 'disimpan' : 'disimpan!'}`, confirmButtonColor: '#7367f0' })
      // Reset form dan pindah ke list
      setForm(defaultForm)
      setIsEditMode(false)
      setEditId(null)
      window.location.href = '/dashboard/patient/list'
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Gagal menyimpan', text: err.message || 'Unknown error', confirmButtonColor: '#7367f0' })
    }
  }

  const handleClear = () => setForm(defaultForm)

return (
    <Card className='mb-2'>
      <CardHeader><CardTitle>{isEditMode ? 'Edit Patient' : 'Add New Patient'}</CardTitle></CardHeader>
      <CardBody>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md='3'><FormGroup><Label>IHS</Label><Input name='ihs' value={form.ihs} onChange={handleChange} placeholder='Enter IHS number' /></FormGroup></Col>
<Col md='3'><FormGroup><Label>NIK</Label><Input name='nik' value={form.nik} onChange={handleChange} placeholder='Enter NIK number' /></FormGroup></Col>
<Col md='3'><FormGroup><Label>Passport</Label><Input name='passport' value={form.passport} onChange={handleChange} placeholder='Enter Passport number' /></FormGroup></Col>
<Col md='3'><FormGroup><Label>Family Card</Label><Input name='familyCard' value={form.familyCard} onChange={handleChange} placeholder='Enter Family Card number' /></FormGroup></Col>

<Col md='3'><FormGroup><Label>Medical Record Number</Label><Input name='medicalRecordNumber' value={form.medicalRecordNumber} onChange={handleChange} placeholder='Enter MRN' /></FormGroup></Col>
<Col md='9'><FormGroup><Label>Fullname *</Label><Input name='fullname' value={form.fullname} onChange={handleChange} required placeholder='Enter full name' /></FormGroup></Col>
<Col md='6'><FormGroup><Label>Gelar Depan</Label><Input name='gelarDepan' value={form.gelarDepan} onChange={handleChange} placeholder='Enter front title (if any)' /></FormGroup></Col>
<Col md='6'><FormGroup><Label>Gelar Belakang</Label><Input name='gelarBelakang' value={form.gelarBelakang} onChange={handleChange} placeholder='Enter back title (if any)' /></FormGroup></Col>

<Col md='4'>
  <FormGroup>
    <Label>Phone Number *</Label>
    <Input
      type='tel'
      name='phoneNumber'
      pattern='[0-9]*'
      inputMode='numeric'
      value={form.phoneNumber}
      onChange={handleChange}
      required
      placeholder='Enter mobile phone number'
    />
  </FormGroup>
</Col>

<Col md='4'>
  <FormGroup>
    <Label>Home Number</Label>
    <Input
      type='tel'
      name='homeNumber'
      pattern='[0-9]*'
      inputMode='numeric'
      value={form.homeNumber}
      onChange={handleChange}
      placeholder='Enter home phone number'
    />
  </FormGroup>
</Col>

            <Col md='4'><FormGroup><Label>Email</Label><Input name='email' type='email' value={form.email} onChange={handleChange} placeholder='Enter email address' /></FormGroup></Col>

             <Col xs='12'><hr /></Col>

            <Col md='4'><FormGroup><Label>Gender *</Label>
              <Input type='select' name='gender' value={form.gender} onChange={handleChange} required>
                <option value=''>Select</option>
                <option value='M'>Man</option>
                <option value='F'>Women</option>
                <option value='O'>Others</option>
              </Input>
            </FormGroup></Col>
            <Col md='4'><FormGroup><Label>Birth Date *</Label><Input type='date' name='birthDate' value={form.birthDate} onChange={handleChange} required /></FormGroup></Col>
            <Col md='4'><FormGroup><Label>Religion *</Label>
              <Input type='select' name='religion' value={form.religion} onChange={handleChange} required>
                <option value=''>Select</option>
                {['KRISTEN', 'KATHOLIK', 'HINDU', 'ISLAM', 'KHONGHUCU', 'BUDHA', 'OTHER'].map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </Input>
            </FormGroup></Col>


             <Col xs='12'><hr /></Col>


            <Col md='2' className='mt-2'>
  <FormGroup check>
    <Label check>
      <Input type='checkbox' name='isDeceased' checked={form.isDeceased} onChange={handleChange} /> Is Deceased
    </Label>
  </FormGroup>
</Col>

{form.isDeceased && (
  <Col md='4'>
    <FormGroup>
      <Label>Deceased Date Time</Label>
      <Input
        type='date'
        name='deceasedDate'
        value={form.deceasedDate}
        onChange={handleChange}
        placeholder='Select date of death'
      />
    </FormGroup>
  </Col>
)}

            <Col xs='12'><hr /></Col>

<Col md='4'>
  <FormGroup>
    <Label>Country</Label>
    <Input
      type='select'
      value={isEditMode && initialAreaParams.countryCode ? initialAreaParams.countryCode : selectedCountry?.code || ''}
      onChange={e => {
        const sel = countries.find(c => c.code === e.target.value) || null
        setSelectedCountry(sel)
        setForm({ ...form, country: sel?.name || '' })
        // Reset lower level selections when country changes
        setSelectedProvince(null)
        setSelectedCity(null)
        setSelectedDistrict(null)
        setSelectedVillage(null)
        setForm(prev => ({ ...prev, province: '', city: '', district: '', village: '' }))
      }}
    >
      <option value=''>Select Country</option>
      {countries.map(c => (
        <option key={c.code} value={c.code}>{c.name}</option>
      ))}
    </Input>
    {/* Debug info */}
    <small className="text-muted">Debug: {countries.length} countries loaded</small>
  </FormGroup>
</Col>

<Col md='4'>
  <FormGroup>
    <Label>Province</Label>
    <Input
      type='select'
      value={isEditMode && initialAreaParams.provinceCode ? initialAreaParams.provinceCode : selectedProvince?.code || ''}
      onChange={e => {
        const sel = provinces.find(p => p.code === e.target.value) || null
        setSelectedProvince(sel)
        setForm({ ...form, province: sel?.name || '' })
        // Reset lower level selections when province changes
        setSelectedCity(null)
        setSelectedDistrict(null)
        setSelectedVillage(null)
        setForm(prev => ({ ...prev, city: '', district: '', village: '' }))
      }}
    >
      <option value=''>Select Province</option>
      {provinces.map(p => (
        <option key={p.code} value={p.code}>{p.name}</option>
      ))}
    </Input>
    {/* Debug info */}
    <small className="text-muted">Debug: {provinces.length} provinces loaded</small>
  </FormGroup>
</Col>

<Col md='4'>
  <FormGroup>
    <Label>City</Label>
    <Input
      type='select'
      value={isEditMode && initialAreaParams.cityCode ? initialAreaParams.cityCode : selectedCity?.code || ''}
      onChange={e => {
        const sel = cities.find(c => c.code === e.target.value) || null
        setSelectedCity(sel)
        setForm({ ...form, city: sel?.name || '' })
        // Reset lower level selections when city changes
        setSelectedDistrict(null)
        setSelectedVillage(null)
        setForm(prev => ({ ...prev, district: '', village: '' }))
      }}
      disabled={!selectedProvince && !(isEditMode && initialAreaParams.provinceCode)}
    >
      <option value=''>Select City</option>
      {cities.map(c => (
        <option key={c.code} value={c.code}>{c.name}</option>
      ))}
    </Input>
    {/* Debug info */}
    <small className="text-muted">Debug: {cities.length} cities loaded</small>
  </FormGroup>
</Col>

<Col md='4'>
  <FormGroup>
    <Label>District</Label>
    <Input
      type='select'
      value={isEditMode && initialAreaParams.districtCode ? initialAreaParams.districtCode : selectedDistrict?.code || ''}
      onChange={e => {
        const sel = districts.find(d => d.code === e.target.value) || null
        setSelectedDistrict(sel)
        setForm({ ...form, district: sel?.name || '' })
        // Reset lower level selections when district changes
        setSelectedVillage(null)
        setForm(prev => ({ ...prev, village: '' }))
      }}
      disabled={!selectedCity && !(isEditMode && initialAreaParams.cityCode)}
    >
      <option value=''>Select District</option>
      {districts.map(d => (
        <option key={d.code} value={d.code}>{d.name}</option>
      ))}
    </Input>
  </FormGroup>
</Col>

<Col md='4'>
  <FormGroup>
    <Label>Village</Label>
    <Input
      type='select'
      value={isEditMode && initialAreaParams.villageCode ? initialAreaParams.villageCode : selectedVillage?.code || ''}
      onChange={e => {
        const sel = villages.find(v => v.code === e.target.value) || null
        setSelectedVillage(sel)
        setForm({ ...form, village: sel?.name || '' })
      }}
      disabled={!selectedDistrict && !(isEditMode && initialAreaParams.districtCode)}
    >
      <option value=''>Select Village</option>
      {villages.map(v => (
        <option key={v.code} value={v.code}>{v.name}</option>
      ))}
    </Input>
  </FormGroup>
</Col>

<Col md='4'>
  <FormGroup>
    <Label>Postal Code</Label>
    <Input 
      type='text' 
      name='postalCode' 
      value={form.postalCode} 
      onChange={handleChange}
      placeholder='Enter postal code'
    />
  </FormGroup>
</Col>

<Col md='2'>
  <FormGroup>
    <Label>RT</Label>
    <Input 
      type='text' 
      name='rt' 
      value={form.rt} 
      onChange={handleChange}
      placeholder='Enter RT'
    />
  </FormGroup>
</Col>

<Col md='2'>
  <FormGroup>
    <Label>RW</Label>
    <Input 
      type='text' 
      name='rw' 
      value={form.rw} 
      onChange={handleChange}
      placeholder='Enter RW'
    />
  </FormGroup>
</Col>

<Col md='12'>
  <FormGroup>
    <Label>Full Address</Label>
    <Input 
      type='textarea' 
      name='fullAddress' 
      value={form.fullAddress} 
      onChange={handleChange} 
      placeholder='Enter complete address'
      rows={3}
    />
  </FormGroup>
</Col>

            <Col xs='12'><hr /></Col>
            <Col md='4'><FormGroup><Label>Marital Status</Label>
            
              <Input type='select' name='maritalStatus' value={form.maritalStatus} onChange={handleChange}>
                 <option value=''>Select</option>
                   {[
                    { value: 'A', label: 'Belum Menikah' },
                    { value: 'M', label: 'Menikah' },
                    { value: 'C', label: 'Cerai' },
                    { value: 'D', label: 'Cerai Mati' },
                    { value: 'W', label: 'Duda / Janda' },
                    { value: 'T', label: 'Tunangan' },
                    { value: 'P', label: 'Pisah' },
                    { value: 'L', label: 'Lajang' },
                    { value: 'S', label: 'Sendiri' },
                    { value: 'U', label: 'Belum Jelas Status' },
                    { value: 'I', label: 'Tidak Diketahui' }
                  ].map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Input>
            </FormGroup></Col>
             <Col xs='12'><hr /></Col>
            <Col md='3'><FormGroup check><Label check><Input type='checkbox' name='isMultipleBirth' checked={form.isMultipleBirth} onChange={handleChange} /> Is Multiple Birth</Label></FormGroup></Col>
            {form.isMultipleBirth && (
              <Col md='3'><FormGroup><Label>Multiple Birth Count</Label><Input type='number' name='multipleBirthCount' value={form.multipleBirthCount} onChange={handleChange} /></FormGroup></Col>
            )}
            <Col md='3'><FormGroup check><Label check><Input type='checkbox' name='isActive' checked={form.isActive} onChange={handleChange} /> Is Active</Label></FormGroup></Col>
          </Row>
           <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
           <Button type='button' color='secondary' onClick={handleClear}>Clear</Button>
           <Button type='submit' color='primary'>{isEditMode ? 'Update' : 'Save'}</Button>
          </div>
        </Form>
      </CardBody>
    </Card>
  )
}

export default FormPasienLengkap