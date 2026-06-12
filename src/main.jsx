
import ReactDOM from 'react-dom/client'
import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { ParkingProvider } from './context/ParkingContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ParkingProvider>
        <App />
      </ParkingProvider>
    </BrowserRouter>
  </StrictMode>,
)
