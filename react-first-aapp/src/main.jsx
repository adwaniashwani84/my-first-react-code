import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Greeting from './ashwin.jsx'
import App from './App.jsx'
import CountByAsh from './cCount.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Greeting/>
    <CountByAsh/>

  
  </StrictMode>,
)
