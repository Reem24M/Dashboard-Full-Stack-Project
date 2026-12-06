import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
// import './index.css'
import App from './app/App.tsx'
import { AuthProvider } from './features/auth/context/AuthContext.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryclient=new QueryClient()
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryclient}>

    <AuthProvider>
      <App />
    </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
)
