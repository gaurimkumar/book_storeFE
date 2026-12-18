import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="734350135532-m30k9amhb2trb3mq6jm21hqq6dpebsg4.apps.googleusercontent.com">
    <BrowserRouter>
     <App />
    </BrowserRouter>
    </GoogleOAuthProvider>
  </StrictMode>,
)
