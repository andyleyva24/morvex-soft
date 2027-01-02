import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import './styles/global.css'
import { MainLayout } from './layouts/MainLayout'
import { Contact } from './pages/Contacto'
import { Nosotros } from './pages/Nosotros'
import { Privacidad } from './pages/Privacidad'
import { Soluciones } from './pages/Soluciones'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path='/Contacto' element={<Contact />} />
          <Route path='/Nosotros' element={<Nosotros />} />
          <Route path='/Soluciones' element={<Soluciones />} />
          <Route path='/Privacidad' element={<Privacidad />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
