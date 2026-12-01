import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/literata/400.css";
import "@fontsource/literata/400-italic.css";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
