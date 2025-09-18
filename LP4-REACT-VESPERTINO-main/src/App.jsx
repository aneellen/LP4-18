//hooks
import { useState } from 'react'
//Components
import FirstComponent from './components/FirstComponent'
//Style
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>IFMS</h1>
      <h2>LP4 + React</h2>
      <FirstComponent/>
    </div>
  )
}

export default App
