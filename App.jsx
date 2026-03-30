import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Component } from 'react'
import { AuthProvider } from './contexts/AuthContext'
import { ProtectedRoute, PublicOnlyRoute } from './components/ProtectedRoute'
import LandingPage  from './pages/LandingPage'
import LoginPage    from './pages/LoginPage'
import SignupPage   from './pages/SignupPage'
import Dashboard    from './pages/Dashboard'

class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(err) { return { error: err } }
  render() {
    if (this.state.error) {
      return (
        <div style={{ minHeight: '100vh', background: '#0D0D0D', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
          <div style={{ maxWidth: 600, color: '#fff' }}>
            <h1 style={{ color: '#D4AF37', marginBottom: '1rem' }}>Something went wrong</h1>
            <pre style={{ background: '#1A1A1A', padding: '1rem', borderRadius: 6, color: '#f87171', fontSize: 13, overflowX: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
              {this.state.error?.message}
              {'\n\n'}
              {this.state.error?.stack}
            </pre>
            <button onClick={() => window.location.href = '/'} style={{ marginTop: '1.5rem', background: '#D4AF37', color: '#000', padding: '0.5rem 1.5rem', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>
              Go Home
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

function App() {
  return (
    <ErrorBoundary>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />

          {/* Public only (redirect if already logged in) */}
          <Route element={<PublicOnlyRoute />}>
            <Route path="/login"  element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Route>

          {/* Protected */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </ErrorBoundary>
  )
}

export default App
