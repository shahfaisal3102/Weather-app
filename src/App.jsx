import { useState } from 'react'
import Weather from './Components/Weather'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="app">
      <Weather />
    </div>
    </>
  )
}

export default App
