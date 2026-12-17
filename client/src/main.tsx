import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { AuthProvider } from '@/context/AuthProvider'
import { SocketProvider } from '@/context/SocketProvider'
import { BrowserRouter } from 'react-router-dom'
import { ToastProvider } from './context/ToastProvider'
import { LiveToasts } from './components/common'
import { NotificationsProvider } from './context/NotificationsProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SocketProvider>
          <ToastProvider>
            <NotificationsProvider>
              <LiveToasts />
              <App />
            </NotificationsProvider>
          </ToastProvider>
        </SocketProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)