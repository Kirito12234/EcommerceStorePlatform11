import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CommerceProvider } from './context/CommerceContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CommerceProvider>
          <App />
          <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
        </CommerceProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
