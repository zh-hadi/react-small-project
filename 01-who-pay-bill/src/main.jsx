import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { HadiContextProvider } from './context/test.jsx'

createRoot(document.getElementById('root')).render(
  <HadiContextProvider>
    <App />
  </HadiContextProvider>
)
