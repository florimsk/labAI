import './App.css'
import NewComponent from './NewComponent'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Symptom Checker</h1>
        <p>Answer a few simple questions to get a suggested next step.</p>
      </header>

      <main>
        <NewComponent />
      </main>
    </div>
  )
}

export default App
