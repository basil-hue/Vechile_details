import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function VehicleDetails() {

    const [vehicle,setVehicle] = useState()

    const {id} = useParams()

    useEffect(()=>{vehicleDetailApi()},[id])

    async function vehicleDetailApi(){

       let response = await axios.get(`http://127.0.0.1:8000/api/vehicles/${id}`);

       if(response.status >= 200 && response.status <= 300)
        
        setVehicle(response.data);
        
    }
  return (
    <div className="container py-4">
      {!vehicle && (
        <div className="text-center text-muted py-5">Loading vehicle details...</div>
      )}

      {vehicle && (
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="card shadow-sm">
              <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-car-front-fill text-primary"></i>
                  <h4 className="mb-0">{vehicle.title}</h4>
                </div>
                <span className="badge text-bg-primary fs-6">₹{vehicle.price}</span>
              </div>
              <div className="card-body">
                <div className="row g-4">
                  <div className="col-12 col-md-6">
                    <ul className="list-group list-group-flush">
                      <li className="list-group-item">
                        <i className="bi bi-speedometer2 me-2 text-secondary"></i>
                        Running KM: <strong>{vehicle.running_km}</strong>
                      </li>
                      <li className="list-group-item">
                        <i className="bi bi-calendar3 me-2 text-secondary"></i>
                        Year: <strong>{vehicle.year}</strong>
                      </li>
                      <li className="list-group-item">
                        <i className="bi bi-fuel-pump me-2 text-secondary"></i>
                        Fuel Type: <strong>{vehicle.fuel_type}</strong>
                      </li>
                    </ul>
                  </div>
                  <div className="col-12 col-md-6">
                    <ul className="list-group list-group-flush">
                      <li className="list-group-item">
                        <i className="bi bi-badge-ad me-2 text-secondary"></i>
                        Brand: <strong>{vehicle.brand}</strong>
                      </li>
                      <li className="list-group-item">
                        <i className="bi bi-card-heading me-2 text-secondary"></i>
                        Model: <strong>{vehicle.model}</strong>
                      </li>
                      {vehicle.color && (
                        <li className="list-group-item">
                          <i className="bi bi-palette me-2 text-secondary"></i>
                          Color: <strong>{vehicle.color}</strong>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="card-footer bg-white d-flex justify-content-end gap-2">
                <button className="btn btn-outline-secondary"><i className="bi bi-arrow-left"></i> Back</button>
                <button className="btn btn-primary"><i className="bi bi-cart-plus"></i> Enquire</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VehicleDetails