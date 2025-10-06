import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />     {/* декларативный */}
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />   {/* декларативный */}
        </a>
      </div>
      <h1>Vite + React</h1>   {/* декларативный */}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}    {/* декларативный */}
        </button>
      </div>
      <div className="date">
           {new Date().getFullYear()}   {/* декларативный */}
      </div>
     
    </>
  )
}

export default App
