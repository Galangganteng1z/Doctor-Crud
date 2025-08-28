// export const formatDateTimeLocal = (date = new Date()) => {
//     const iso = date.toISOString().split('T')
//     return `${iso[0]}T${iso[1].split('Z')[0]}`
// }

// export const formatDateTimeLocal = (date = new Date()) => {
//     // Ensure we always work with a Date object
//     const d = date instanceof Date ? date : new Date(date)
  
//     if (isNaN(d.getTime())) {
//       console.error("Invalid date:", date)
//       return ""
//     }
  
//     const iso = d.toISOString().split('T')
//     return `${iso[0]}T${iso[1].slice(0, 5)}` // keep HH:mm only, drop seconds + Z
// }

export const formatDateTimeLocal = (date = new Date()) => {
  const d = date instanceof Date ? date : new Date(date)

  if (isNaN(d.getTime())) {
    console.error("Invalid date:", date)
    return ""
  }

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  const hours = String(d.getHours()).padStart(2, "0")
  const minutes = String(d.getMinutes()).padStart(2, "0")

  return `${year}-${month}-${day}T${hours}:${minutes}`
}

export const formatDate = (value) => {
    if (!value) return null // or leave it out if backend allows
    const d = new Date(value)
    if (isNaN(d)) return null // invalid date
    return d.toISOString()
}

export const formatDateReadable = (value) => {
  if (!value) return null // or leave it out if backend allows
  
  return new Date(value).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })
}