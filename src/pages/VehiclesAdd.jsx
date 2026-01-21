import React, { useState } from 'react';

function VehiclesAdd() {
  const [Vehicle, setVehicles] = useState({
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
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(Vehicle);
  };

  return (
    <div className="container py-4">
      <div className="card shadow-sm">
        <div className="card-header bg-white border-0">
          <h4 className="mb-1 d-flex align-items-center gap-2"><i className="bi bi-car-front"></i> Vehicle Registration</h4>
          <p className="text-muted mb-0">Fill in the details to list your vehicle</p>
        </div>

        <form id="vehicleForm" onSubmit={handleSubmit} className="card-body">
          {/* Basic Information */}
          <div className="h6 text-uppercase text-muted mb-3 d-flex align-items-center gap-2">
            <i className="bi bi-info-circle"></i> Basic Information
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label htmlFor="title" className="form-label">Title *</label>
              <div className="icon-input">
                <i className="bi bi-tag"></i>
                <input
                  type="text"
                  className="form-control"
                  id="title"
                  name="title"
                  required
                  placeholder="e.g., Honda City VX 2020"
                  value={Vehicle.title}
                  onChange={(e) => setVehicles({ ...Vehicle, title: e.target.value })}
                />
              </div>
            </div>

            <div className="col-md-6">
              <label htmlFor="category" className="form-label">Category *</label>
              <select
                className="form-select"
                id="category"
                name="category"
                required
                value={Vehicle.category}
                onChange={(e) => setVehicles({ ...Vehicle, category: e.target.value })}
              >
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
              <div className="icon-input">
                <i className="bi bi-building"></i>
                <input
                  type="text"
                  className="form-control"
                  id="brand"
                  name="brand"
                  required
                  placeholder="e.g., Honda"
                  value={Vehicle.brand}
                  onChange={(e) => setVehicles({ ...Vehicle, brand: e.target.value })}
                />
              </div>
            </div>

            <div className="col-md-6">
              <label htmlFor="model" className="form-label">Model *</label>
              <div className="icon-input">
                <i className="bi bi-card-heading"></i>
                <input
                  type="text"
                  className="form-control"
                  id="model"
                  name="model"
                  required
                  placeholder="e.g., City VX"
                  value={Vehicle.model}
                  onChange={(e) => setVehicles({ ...Vehicle, model: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="h6 text-uppercase text-muted mb-3 d-flex align-items-center gap-2">
            <i className="bi bi-sliders"></i> Vehicle Details
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-4">
              <label htmlFor="year" className="form-label">Year *</label>
              <div className="icon-input">
                <i className="bi bi-calendar"></i>
                <input
                  type="text"
                  className="form-control"
                  id="year"
                  name="year"
                  required
                  placeholder="2020"
                  value={Vehicle.year}
                  onChange={(e) => setVehicles({ ...Vehicle, year: e.target.value })}
                />
              </div>
            </div>

            <div className="col-md-4">
              <label htmlFor="running_km" className="form-label">Running KM *</label>
              <div className="icon-input">
                <i className="bi bi-speedometer2"></i>
                <input
                  type="number"
                  className="form-control"
                  id="running_km"
                  name="running_km"
                  required
                  placeholder="50000"
                  value={Vehicle.running_km}
                  onChange={(e) => setVehicles({ ...Vehicle, running_km: e.target.value })}
                />
              </div>
            </div>

            <div className="col-md-4">
              <label htmlFor="color" className="form-label">Color *</label>
              <div className="icon-input">
                <i className="bi bi-palette"></i>
                <input
                  type="text"
                  className="form-control"
                  id="color"
                  name="color"
                  required
                  placeholder="White"
                  value={Vehicle.color}
                  onChange={(e) => setVehicles({ ...Vehicle, color: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label htmlFor="fuel_type" className="form-label">Fuel Type *</label>
              <select
                className="form-select"
                id="fuel_type"
                name="fuel_type"
                required
                value={Vehicle.fuel_type}
                onChange={(e) => setVehicles({ ...Vehicle, fuel_type: e.target.value })}
              >
                <option value="">Select</option>
                <option value="petrol">Petrol</option>
                <option value="diesel">Diesel</option>
                <option value="ev">EV</option>
                <option value="cng">CNG</option>
              </select>
            </div>

            <div className="col-md-6">
              <label htmlFor="owner_type" className="form-label">Owner Type *</label>
              <select
                className="form-select"
                id="owner_type"
                name="owner_type"
                required
                value={Vehicle.owner_type}
                onChange={(e) => setVehicles({ ...Vehicle, owner_type: e.target.value })}
              >
                <option value="">Select</option>
                <option value="single_owner">Single Owner</option>
                <option value="second_owner">Second Owner</option>
                <option value="third_owner">Third Owner</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Price & Location */}
          <div className="h6 text-uppercase text-muted mb-3 d-flex align-items-center gap-2">
            <i className="bi bi-currency-rupee"></i> Price & Location
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label htmlFor="price" className="form-label">Price (₹) *</label>
              <div className="icon-input">
                <i className="bi bi-cash-stack"></i>
                <input
                  type="number"
                  className="form-control"
                  id="price"
                  name="price"
                  required
                  placeholder="500000"
                  value={Vehicle.price}
                  onChange={(e) => setVehicles({ ...Vehicle, price: e.target.value })}
                />
              </div>
            </div>

            <div className="col-md-6">
              <label htmlFor="location" className="form-label">Location *</label>
              <div className="icon-input">
                <i className="bi bi-geo-alt"></i>
                <input
                  type="text"
                  className="form-control"
                  id="location"
                  name="location"
                  required
                  placeholder="e.g., Mumbai"
                  value={Vehicle.location}
                  onChange={(e) => setVehicles({ ...Vehicle, location: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              className="form-control"
              id="description"
              name="description"
              rows="4"
              placeholder="Add any additional details about the vehicle..."
              value={Vehicle.description}
              onChange={(e) => setVehicles({ ...Vehicle, description: e.target.value })}
            ></textarea>
          </div>

          <div className="d-flex justify-content-end">
            <button type="submit" className="btn btn-primary btn-lg">
              <i className="bi bi-check-circle"></i> Submit Vehicle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VehiclesAdd;
