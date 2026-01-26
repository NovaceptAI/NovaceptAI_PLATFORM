import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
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
        <Route path="/pet-tech" element={<PetTech />} />
        <Route path="/self-learning" element={<SelfLearning />} />
        <Route path="/health-tech" element={<HealthTech />} />
        <Route path="/smart-living" element={<SmartLiving />} />
      </Routes>
    </Router>
  )
}

export default App
