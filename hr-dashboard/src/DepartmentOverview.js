import React from 'react';

const DepartmentOverview = ({ departments = [] }) => {
  return (
    <section className="department-overview">
      <h2>Department Overview</h2>
      <ul>
        {departments.map(department => (
          <li key={department.id}>
            <strong>{department.name}</strong>
            <p>Performance: {department.performance}</p>
            <p>Budget: {department.budget}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default DepartmentOverview;