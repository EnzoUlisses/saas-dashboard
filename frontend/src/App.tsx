import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { authService } from './services/authService'
import Login from './pages/Login'
import ListaProjetos from './pages/ListaProjetos'
import DetalheProjeto from './pages/DetalheProjeto'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  return authService.isAuthenticated() ? <>{children}</> : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><ListaProjetos /></PrivateRoute>} />
        <Route path="/projetos/:id" element={<PrivateRoute><DetalheProjeto /></PrivateRoute>} />
      </Routes>
    </Router>
  )
}
