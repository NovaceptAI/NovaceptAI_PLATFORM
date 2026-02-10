import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import Engines from './pages/Engines'
import Platforms from './pages/Platforms'
import Services from './pages/Services'
import Research from './pages/Research'
import About from './pages/About'
import Launch from './pages/Launch'
import PetTech from './pages/PetTech'
import SelfLearning from './pages/SelfLearning'
import HealthTech from './pages/HealthTech'
import SmartLiving from './pages/SmartLiving'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/engines" element={<Engines />} />
        <Route path="/platforms" element={<Platforms />} />
        <Route path="/services" element={<Services />} />
        <Route path="/research" element={<Research />} />
        <Route path="/about" element={<About />} />
        <Route path="/launch" element={<Launch />} />
        <Route path="/pet-tech" element={<PetTech />} />
        <Route path="/self-learning" element={<SelfLearning />} />
        <Route path="/health-tech" element={<HealthTech />} />
        <Route path="/smart-living" element={<SmartLiving />} />
      </Routes>
    </Router>
  )
}

export default App
