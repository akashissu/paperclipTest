import React, { useState } from 'react';

function VehicleDetailsForm() {
  const [vehicleDetails, setVehicleDetails] = useState({ make: '', model: '', year: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVehicleDetails({ ...vehicleDetails, [name]: value });
  };

  return (
    <div className="vehicle-details-form">
      <h2>Vehicle Details</h2>
      <form>
        <input
          type="text"
          name="make"
          placeholder="Make"
          value={vehicleDetails.make}
          onChange={handleChange}
        />
        <input
          type="text"
          name="model"
          placeholder="Model"
          value={vehicleDetails.model}
          onChange={handleChange}
        />
        <input
          type="text"
          name="year"
          placeholder="Year"
          value={vehicleDetails.year}
          onChange={handleChange}
        />
      </form>
    </div>
  );
}

export default VehicleDetailsForm;