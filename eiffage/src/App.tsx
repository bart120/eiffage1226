import { BrowserRouter } from 'react-router/internal/react-server-client'
import './App.css'
import MainRoutes from './core/routes/MainRoutes'


function App() {

  return (
    <BrowserRouter>
      <MainRoutes />
    </BrowserRouter>
  )
}

export default App
