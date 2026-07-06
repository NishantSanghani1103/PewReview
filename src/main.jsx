import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import $ from 'jquery'
import './index.css'
import '../public/assets/css/bootstrap.min.css'
import '../public/assets/css/jquery.mCustomScrollbar.min.css'
import '../public/assets/css/style.css'
import '../public/assets/fonts/fontAwesome/fontawesome-all.css'
import '../public/assets/fonts/font-stylesheet.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
