import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import VehicleList from './pages/VehicleList'
import VehiclesAdd from './pages/VehiclesAdd'
import VehicleDetails from './pages/VehicleDetails'
import VehicleUpdate from './pages/VehicleUpdate'

function App() {
  return (
    <div>
      <BrowserRouter>
      
      <Routes>

        
        <Route path='/vehicles' element={<VehicleList></VehicleList>}></Route>
        <Route path='/vehicle-add' element={<VehiclesAdd></VehiclesAdd>}></Route>
        <Route path='/vehicle/:id/' element={<VehicleDetails></VehicleDetails>}></Route>
        <Route path='/vehicle-update/:id/' element={<VehicleUpdate></VehicleUpdate>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App