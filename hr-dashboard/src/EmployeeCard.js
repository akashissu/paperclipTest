import React from 'react';

const EmployeeCard = ({ employee }) => {
  return (
    <div className="employee-card">
      <h3>{employee.name}</h3>
      <p>Position: {employee.position}</p>
      <p>Contact: {employee.contact}</p>
      <button>View Details</button>
    </div>
  );
};

export default EmployeeCard;