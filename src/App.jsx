import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/home/home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <main className='min-h-screen'>
    <Home></Home>
    </main>
    <footer>Footer</footer>
    </>
  )
}

export default App
