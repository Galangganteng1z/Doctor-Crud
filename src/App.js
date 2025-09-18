// ** Router Import
import Router from './router/Router'
import axios from 'axios'
import './iframe-fix.css'

// Configure Axios base URL for API requests
axios.defaults.baseURL = process.env.REACT_APP_API_URL || 'https://api-dev-clinico.bali-nesia.com'

const App = props => <Router />

export default App
