import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing    from './pages/Landing'
import Dashboard  from './pages/Dashboard'
import Pricing    from './pages/Pricing'
import Onboarding from './pages/Onboarding'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"            element={<Landing />} />
        <Route path="/dashboard"   element={<Dashboard />} />
        <Route path="/pricing"     element={<Pricing />} />
        <Route path="/onboarding"  element={<Onboarding />} />
        <Route path="*"            element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
