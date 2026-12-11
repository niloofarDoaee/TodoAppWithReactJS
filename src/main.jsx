import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import './main.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter basename="/TodoAppWithReactJS">
      <App />
    </BrowserRouter>
   
  </StrictMode>,
)
