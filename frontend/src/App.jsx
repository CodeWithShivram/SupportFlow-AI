
import { useState } from 'react'
import { getHealth } from './services/api'
import './App.css'

function App() {
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function checkBackend() {
    setLoading(true)
    setError(null)
    setHealth(null)

    try {
      const data = await getHealth()
      setHealth(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container">
      <h1>SupportFlow AI</h1>
      <p>AI-powered customer support platform</p>

      <div className="status">
        Frontend is running successfully
      </div>

      <button onClick={checkBackend} disabled={loading}>
        {loading ? 'Checking...' : 'Check Backend'}
      </button>

      {health && (
        <div className="status">
          <h3>Backend Connected</h3>
          <p>Status: {health.status}</p>
          <p>Service: {health.service}</p>
          <p>Timestamp: {health.timestamp}</p>
        </div>
      )}

      {error && (
        <div className="error">
          <h3>Backend Connection Failed</h3>
          <p>{error}</p>
        </div>
      )}
    </main>
  )
}

export default App
