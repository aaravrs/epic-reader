import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Reader from './pages/testmain/testmain.tsx'
import { Button } from './pages/components/Components.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    <Button />
  </StrictMode>,
)
