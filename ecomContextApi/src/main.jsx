import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ClerkProvider } from '@clerk/clerk-react'
import CartState from './context/CartState.jsx'
createRoot(document.getElementById('root')).render(
    <CartState>
 <ClerkProvider publishableKey={"pk_test_Y2hvaWNlLXRvcnRvaXNlLTI5NTguY2xlcmsuYWNjb3VudHMuZGV2JA"}>
    <App />
    </ClerkProvider>
    </CartState>

)
