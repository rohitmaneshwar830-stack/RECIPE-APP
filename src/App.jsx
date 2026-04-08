import React from 'react'
import Mainroutes from './routes/Mainroutes'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className='py-10 px-[10%] w-screen h-screen text-white font-thin bg-gray-800'>
      <Navbar />
      <Mainroutes />
      
    </div>
  )
}

export default App