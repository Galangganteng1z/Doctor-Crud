// export const formatDateTimeLocal = (date = new Date()) => {
//     const iso = date.toISOString().split('T')
//     return `${iso[0]}T${iso[1].split('Z')[0]}`
// }

export const formatDateTimeLocal = (date = new Date()) => {
    // Ensure we always work with a Date object
    const d = date instanceof Date ? date : new Date(date)
  
    if (isNaN(d.getTime())) {
      console.error("Invalid date:", date)
      return ""
    }
  
    const iso = d.toISOString().split('T')
    return `${iso[0]}T${iso[1].slice(0, 5)}` // keep HH:mm only, drop seconds + Z
}

export const formatDate = (value) => {
    if (!value) return null // or leave it out if backend allows
    const d = new Date(value)
    if (isNaN(d)) return null // invalid date
    return d.toISOString()
}