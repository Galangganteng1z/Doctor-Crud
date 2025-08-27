import { Button } from 'reactstrap'
import { Link, useLocation, useHistory } from 'react-router-dom'
import notAuthImg from '@src/assets/images/pages/not-authorized.svg'
import { useEffect, useState, useContext} from 'react'
import { handleLogin } from '@store/actions/auth'
import { useDispatch } from 'react-redux'
import { AbilityContext } from '@src/utility/context/Can'
import '@styles/base/pages/page-misc.scss'

const GoogleAuth = () => {
  const [code, setCode] = useState('')
  const [state, setState] = useState('')
  const dispatch = useDispatch()
  const ability = useContext(AbilityContext)
  const location = useLocation()
  const history = useHistory()

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search)
    const codeParam = queryParams.get('code')
    const stateParam = queryParams.get('state')

    if (codeParam) {
      setCode(codeParam)
    }

    if (stateParam) {
      setState(stateParam)
    }

    console.log(`Code Param: ${codeParam}, State Param: ${stateParam}`)
  }, [location.search])

  const handleGoogleAuthCallback = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_BE_BASE_URL}/api/v1/auth/google/callback?code=${code}&state=${state}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error('Failed to authenticate with Google')
      }

      const data = await response.json()

      if (response.status === 200) {        
        const accessToken = data.data.accessToken
        const refreshToken = data.data.refreshToken        
        const dataPass = {
          id: 1,
          fullName: data.data.name,
          username: data.data.name,
          avatar: "/static/media/avatar-s-11.1d46cc62.jpg",
          email: data.data.email,
          role: "admin",
          ability: [
              {
                  action: "manage",
                  subject: "all"
              }
          ],
          extras: {
              eCommerceCartItemsCount: 5
          },
          accessToken,
          refreshToken
        }
  
        const handleData = handleLogin(dataPass)      
        dispatch(handleData)
        
        ability.update([
          {
            action: 'manage',
            subject: 'all'
          }
        ])     
        history.push('/')

      } 
     
    } catch (error) {
      console.error('Error during Google authentication:', error)
    }
  }

  useEffect(() => {
    if (code && state) {
      handleGoogleAuthCallback()
    }
  }, [code, state])

  return (
    <div className='misc-wrapper'>
      <a className='brand-logo' href='/'>
        <svg viewBox='0 0 139 95' version='1.1' height='28'>
          <defs>
            <linearGradient x1='100%' y1='10.5120544%' x2='50%' y2='89.4879456%' id='linearGradient-1'>
              <stop stopColor='#000000' offset='0%'></stop>
              <stop stopColor='#FFFFFF' offset='100%'></stop>
            </linearGradient>
            <linearGradient x1='64.0437835%' y1='46.3276743%' x2='37.373316%' y2='100%' id='linearGradient-2'>
              <stop stopColor='#EEEEEE' stopOpacity='0' offset='0%'></stop>
              <stop stopColor='#FFFFFF' offset='100%'></stop>
            </linearGradient>
          </defs>
          <g id='Page-1' stroke='none' strokeWidth='1' fill='none' fillRule='evenodd'>
            <g id='Artboard' transform='translate(-400.000000, -178.000000)'>
              <g id='Group' transform='translate(400.000000, 178.000000)'>
                <path
                  d='M-5.68434189e-14,2.84217094e-14 L39.1816085,2.84217094e-14 L69.3453773,32.2519224 L101.428699,2.84217094e-14 L138.784583,2.84217094e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L6.71554594,44.4188507 C2.46876683,39.9813776 0.345377275,35.1089553 0.345377275,29.8015838 C0.345377275,24.4942122 0.230251516,14.560351 -5.68434189e-14,2.84217094e-14 Z'
                  id='Path'
                  className='text-primary'
                  style={{ fill: 'currentColor' }}
                ></path>
                <path
                  d='M69.3453773,32.2519224 L101.428699,1.42108547e-14 L138.784583,1.42108547e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L32.8435758,70.5039241 L69.3453773,32.2519224 Z'
                  id='Path'
                  fill='url(#linearGradient-1)'
                  opacity='0.2'
                ></path>
                <polygon
                  id='Path-2'
                  fill='#000000'
                  opacity='0.049999997'
                  points='69.3922914 32.4202615 32.8435758 70.5039241 54.0490008 16.1851325'
                ></polygon>
                <polygon
                  id='Path-2'
                  fill='#000000'
                  opacity='0.099999994'
                  points='69.3922914 32.4202615 32.8435758 70.5039241 58.3683556 20.7402338'
                ></polygon>
                <polygon
                  id='Path-3'
                  fill='url(#linearGradient-2)'
                  opacity='0.099999994'
                  points='101.428699 0 83.0667527 94.1480575 130.378721 47.0740288'
                ></polygon>
              </g>
            </g>
          </g>
        </svg>
        <h2 className='brand-text text-primary ml-1'>Clinico</h2>
      </a>
      <div className='misc-inner p-2 p-sm-3'>
        <div className='w-100 text-center'>
          <h2 className='mb-1'>Logging in with google...</h2>
          <p className='mb-2'>
            Hey there! You're trying to log in with Google SSO. Just a heads up: make sure you have a valid Google account and have given the required permissions.
          </p>
          <Button tag={Link} to='/pages/login-v2' color='primary' className='btn-sm-block mb-1'>
            Back to login
          </Button>
          <img className='img-fluid' src={notAuthImg} alt='Not authorized page' />
        </div>
      </div>
    </div>
  )
}
export default GoogleAuth
