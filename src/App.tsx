import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import './styles/global.css'
import { MainLayout } from './layouts/MainLayout'
import { Contact } from './pages/Contacto'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path='/Contacto' element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
