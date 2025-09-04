import { createContext, useContext, useEffect, useState } from "react"
import { jwtDecode } from "jwt-decode"
import { handleLogout } from '@store/actions/auth'
import { useDispatch, useSelector } from 'react-redux'
import { getProfile } from '@src/store/authentication/actions/index.js'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const dispatch = useDispatch()
    const [isLoggedIn, setLoggedIn] = useState(true)    
    const [user, setUser] = useState(null)    
    const authentication = useSelector(state => state.authentication)

    useEffect(() => {        
        if (authentication.account) {                
            setUser(authentication.account)
        }        
    }, [authentication.account]) 

    useEffect(() => {
        dispatch(getProfile()) // no .then needed
    }, [dispatch])

    useEffect(() => {
        dispatch(getProfile()).then(data => {            
            setUser({ data })
          })

        let timerId

        const scheduledLoopAction = () => {
            // This function will be called repeatedly by setTimeout.
            // In a real authentication context, this might be used for:
            // - Periodically checking token expiration
            // - Automatically refreshing an access token before it expires
            // - Cleaning up expired sessions
            // console.log("AuthContext: Executing scheduled action via setTimeout loop.")

            const accessToken = localStorage.getItem('accessToken')
            if (accessToken) {                
                const decoded = jwtDecode(accessToken)                

                if (decoded.exp && decoded.exp * 1000 < Date.now()) {                    
                    dispatch(handleLogout())
                    setLoggedIn(false)                      
                } else {                    
                    setLoggedIn(true)                    
                }

                // Schedule the next iteration
                timerId = setTimeout(scheduledLoopAction, 1 * 1000) // Example: run every 60 seconds (1 minute)
            }            
        }

        // Start the initial loop after a delay
        timerId = setTimeout(scheduledLoopAction, 1 * 1000) // Start after 1 minute

        // Cleanup function: clear the timer when the component unmounts
        return () => {
            clearTimeout(timerId)
        }
    }, []) // Empty dependency array ensures this effect runs once on mount and cleans up on unmount.

    return (
        <AuthContext.Provider value={{ isLoggedIn, user }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
