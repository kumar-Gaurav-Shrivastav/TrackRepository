import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import React from 'react'
import ToggleButtonPage from './components/ToggleButtonPage.tsx'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
      <ToggleButtonPage />
  </React.StrictMode>,
)
