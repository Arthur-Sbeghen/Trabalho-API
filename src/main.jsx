import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { NotasProvider } from "./NotasContext";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <NotasProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </NotasProvider>,
)
