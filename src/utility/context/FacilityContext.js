import { createContext, useContext, useEffect, useState } from "react"
import { jwtDecode } from "jwt-decode"
import { useDispatch } from 'react-redux'
import { handleLogout } from '@store/actions/auth'


const FacilityContext = createContext()

export const FacilityProvider = ({ children }) => {
  const [isHaveFacility, setIsHaveFacility] = useState(false)

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken')
    if (!accessToken) {
      setIsHaveFacility(false)
      return
    }

    try {
      const decoded = jwtDecode(accessToken)
      console.log('decoded', decoded)

      if (decoded?.facilities?.length > 0) {
        console.log('Have Facility')
        setIsHaveFacility(true)
      } else {
        console.log("Don't Have Facility")
        setIsHaveFacility(false)
      }
    } catch (error) {
      console.error("Invalid token", error)
      setIsHaveFacility(false)
    }
  }, []) // 👈 only run once (on mount)

  return (
    <FacilityContext.Provider value={{ isHaveFacility }}>
      {children}
    </FacilityContext.Provider>
  )
}

export const useFacility = () => useContext(FacilityContext)
