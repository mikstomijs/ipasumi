import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './navbar/Navbar'

function App() {
  return (
    <>
      
      <h1>Īpašumi</h1>
      <Navbar/>
      <Outlet />
    </>
  )
}

export default App
