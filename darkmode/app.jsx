import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const[dark,setDark] = useState(0)
  return(
    <div style={{
      backgroundColor:dark?"black":"white",
      color:dark?"white":"black",
      height:"100vh",
      textAlign:"center",
      paddingTop:"50px"
    }}>
      <h1>Dark Mode Toggle</h1>
      <p>Welcome to Dark Mode Toggle simulation.</p>
      <button onClick={() => setDark(!dark)}>{dark?"Light":"Dark"}</button>
    </div>
  )
}

export default App
