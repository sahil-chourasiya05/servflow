import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { AuthProvider } from '@/context/AuthProvider'
import { SocketProvider } from '@/context/SocketProvider'
import { BrowserRouter } from 'react-router-dom'
import { ToastProvider } from './context/ToastProvider'
import { LiveToasts } from './components/common'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SocketProvider>
          <ToastProvider>
            <LiveToasts />
            <App />
          </ToastProvider>
        </SocketProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)