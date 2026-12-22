import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Función importada de React DOM. Obtiene el <div id="root"> de index.html y
// convierte ese elemento en el punto de montaje de React y 
// render() indica que componentes deben mostrarse
// StrictMode es el envoltorio que rodea los componentes React, en este caso App.tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
