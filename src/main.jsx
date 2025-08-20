import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './context/ContextShare.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="616159018822-jcu4rn1q9n4j46c668bnlhqhvrktupjn.apps.googleusercontent.com">
     <ContextShare>
      <App/>
</ContextShare>
      </GoogleOAuthProvider>; 
    </BrowserRouter>               
  </StrictMode>,
)
