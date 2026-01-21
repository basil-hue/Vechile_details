import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function VehicleList() {

    const [vehicles,setVehicles] = useState(null)
    const navigate = useNavigate()

    useEffect(()=>{

        getAllVehicleListApi()

    },[])

    
    async function getAllVehicleListApi(){

        let response = await axios.get("http://127.0.0.1:8000/api/vehicles")

        // let data = await response.json()

        console.log(response.data,"hew");

        // console.log(data);
        
        

        setVehicles(response.data)
    }

    async function deleteVehicleApi(id){

        let response = await axios.delete(`http://127.0.0.1:8000/api/vehicles/${id}/`)

        if(response.status >= 200 && response.status <= 300)
        
        getAllVehicleListApi();

    }






  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Vehicles</h3>
        <div className="input-group w-auto">
          <span className="input-group-text bg-white"><i className="bi bi-search"></i></span>
          <input type="text" className="form-control" placeholder="Search vehicles..." />
        </div>
      </div>

      <div className="row g-4">
        {vehicles && vehicles.map((v) => {
          return (
            <div className="col-12 col-sm-6 col-lg-4" key={v.id || v.title}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title d-flex align-items-center gap-2">
                    <i className="bi bi-car-front-fill text-primary"></i>
                    {v.title}
                  </h5>
                  <ul className="list-unstyled small mb-3">
                    <li className="d-flex align-items-center gap-2"><i className="bi bi-speedometer2 text-secondary"></i> Running KM: <strong>{v.running_km}</strong></li>
                    <li className="d-flex align-items-center gap-2"><i className="bi bi-calendar3 text-secondary"></i> Year: <strong>{v.year}</strong></li>
                    <li className="d-flex align-items-center gap-2"><i className="bi bi-cash-coin text-secondary"></i> Price: <strong>₹{v.price}</strong></li>
                  </ul>
                  <div className="d-flex gap-2">
                    <button onClick={() => navigate(`/vehicle/${v.id}/`)} className="btn btn-outline-primary btn-sm"><i className="bi bi-eye"></i> View</button>
                    <button onClick={() => navigate(`/vehicle-update/${v.id}/`)} className="btn btn-outline-secondary btn-sm"><i className="bi bi-pencil-square"></i> Edit</button>
                     <button onClick={() => {deleteVehicleApi(v.id)}} className="btn btn-outline-danger btn-sm"><i className="bi bi-trash"></i> Delete</button>
                    <button className="btn btn-primary btn-sm"><i className="bi bi-cart-plus"></i> Enquire</button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default VehicleList