import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from 'react-oidc-context'
import { oicdConfig } from './auth/oicdConfig.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider {...oicdConfig}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
   </AuthProvider>
  </StrictMode>,
)
