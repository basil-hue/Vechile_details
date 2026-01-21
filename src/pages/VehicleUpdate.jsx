import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

function VehicleUpdate() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [vehicle, setVehicle] = useState({
    title: "",
    running_km: "",
    year: "",
    fuel_type: "",
    owner_type: "",
    color: "",
    description: "",
    brand: "",
    model: "",
    location: "",
    price: "",
    category: ""
  })

  useEffect(() => {
    fetchVehicle()
  }, [id])

  async function fetchVehicle() {
    const response = await axios.get(`http://127.0.0.1:8000/api/vehicles/${id}/`)
    if (response.status>= 200 && response.status<=300)
    setVehicle(response.data)
  }

  function handleChange(e) {
    const { name, value } = e.target
    setVehicle(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    await axios.put(`http://127.0.0.1:8000/api/vehicles/${id}/`, vehicle)
    alert('Vehicle updated successfully')
    navigate(`/vehicle/${id}/`)
   
  }

  return (
    <div className="container py-4">
      {vehicle&&(
        <div className="card shadow-sm">
          <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-pencil-square text-primary"></i>
              <h4 className="mb-0">Edit Vehicle</h4>
            </div>
            <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate(-1)}>
              <i className="bi bi-arrow-left"></i> Back
            </button>
          </div>
          <form className="card-body" onSubmit={handleSubmit}>
            <div className="h6 text-uppercase text-muted mb-3 d-flex align-items-center gap-2">
              <i className="bi bi-info-circle"></i> Basic Information
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label htmlFor="title" className="form-label">Title *</label>
                <input type="text" id="title" name="title" className="form-control" value={vehicle.title } onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <label htmlFor="category" className="form-label">Category *</label>
                <select id="category" name="category" className="form-select" value={vehicle.category} onChange={handleChange} required>
                  <option value="">Select</option>
                  <option value="bike">Bike</option>
                  <option value="car">Car</option>
                  <option value="auto">Auto</option>
                  <option value="traveler">Traveler</option>
                  <option value="others">Others</option>
                </select>
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label htmlFor="brand" className="form-label">Brand *</label>
                <input type="text" id="brand" name="brand" className="form-control" value={vehicle.brand } onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <label htmlFor="model" className="form-label">Model *</label>
                <input type="text" id="model" name="model" className="form-control" value={vehicle.model} onChange={handleChange} required />
              </div>
            </div>

            <div className="h6 text-uppercase text-muted mb-3 d-flex align-items-center gap-2">
              <i className="bi bi-sliders"></i> Vehicle Details
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label htmlFor="year" className="form-label">Year *</label>
                <input type="text" id="year" name="year" className="form-control" value={vehicle.year} onChange={handleChange} required />
              </div>
              <div className="col-md-4">
                <label htmlFor="running_km" className="form-label">Running KM *</label>
                <input type="number" id="running_km" name="running_km" className="form-control" value={vehicle.running_km} onChange={handleChange} required />
              </div>
              <div className="col-md-4">
                <label htmlFor="color" className="form-label">Color *</label>
                <input type="text" id="color" name="color" className="form-control" value={vehicle.color} onChange={handleChange} required />
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label htmlFor="fuel_type" className="form-label">Fuel Type *</label>
                <select id="fuel_type" name="fuel_type" className="form-select" value={vehicle.fuel_type } onChange={handleChange} required>
                  <option value="">Select</option>
                  <option value="petrol">Petrol</option>
                  <option value="diesel">Diesel</option>
                  <option value="ev">EV</option>
                  <option value="cng">CNG</option>
                </select>
              </div>
              <div className="col-md-6">
                <label htmlFor="owner_type" className="form-label">Owner Type *</label>
                <select id="owner_type" name="owner_type" className="form-select" value={vehicle.owner_type} onChange={handleChange} required>
                  <option value="">Select</option>
                  <option value="single_owner">Single Owner</option>
                  <option value="second_owner">Second Owner</option>
                  <option value="third_owner">Third Owner</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="h6 text-uppercase text-muted mb-3 d-flex align-items-center gap-2">
              <i className="bi bi-currency-rupee"></i> Price & Location
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label htmlFor="price" className="form-label">Price (₹) *</label>
                <input type="number" id="price" name="price" className="form-control" value={vehicle.price } onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <label htmlFor="location" className="form-label">Location *</label>
                <input type="text" id="location" name="location" className="form-control" value={vehicle.location } onChange={handleChange} required />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="description" className="form-label">Description</label>
              <textarea id="description" name="description" rows="4" className="form-control" value={vehicle.description} onChange={handleChange}></textarea>
            </div>

            <div className="d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default VehicleUpdate
