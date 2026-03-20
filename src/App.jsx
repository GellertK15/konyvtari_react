import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Index from './pages/Index'
import Kep from './pages/Kep'
import UjKonyv from './pages/Uj'
import KonyvekListaja from './pages/Lista'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './pages/konyvtari.css'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/konyvek-listaja" element={<KonyvekListaja />} />
        <Route path="/uj-konyv" element={<UjKonyv />} />
        <Route path="/borito-modositas" element={<Kep />} />
      </Routes>
    </BrowserRouter>
  );
};


export default App
