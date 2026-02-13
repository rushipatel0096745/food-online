import { useState } from 'react'
// import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Collections from './pages/Collections';

function App() {

  return (
    <>
    <Navbar />
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/collections/:collectionId' element={<Collections/>}/>

     </Routes>
    </>
  )
}

export default App
