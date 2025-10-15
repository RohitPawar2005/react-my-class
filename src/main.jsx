
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import './index.css'
// import App from './Tailwind.jsx'
// import Props from './Props.jsx'
// import App from './Routing.jsx'
import { BrowserRouter } from 'react-router-dom'
// import Layout from './Layout.jsx'
// import App from './State.jsx'
// import App from './Form.jsx'

// import Map from './Map.jsx'
// import App from './Conditional.jsx'
// import Ccontect from './Ccontect'
// import Mycontext from './Mycontext'
import App from './RFrom.jsx'


createRoot(document.getElementById('root')).render(

< BrowserRouter>
   <App/>
</ BrowserRouter>
)

