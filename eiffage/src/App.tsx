import { BrowserRouter } from 'react-router/internal/react-server-client'
import './App.css'
import MainRoutes from './core/routes/MainRoutes'
import { Provider } from 'react-redux'
import { store } from './core/redux/store'


function App() {

  return (
    <Provider store={store}>
      <BrowserRouter>
        <MainRoutes />
      </BrowserRouter>
    </Provider>
  )
}

export default App
