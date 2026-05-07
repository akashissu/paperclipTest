import React from 'react';

const AttendanceTable = ({ records = [] }) => {
  return (
    <section className="attendance-table">
      <h2>Attendance Records</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>In-Time</th>
            <th>Out-Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={index}>
              <td>{record.date}</td>
              <td>{record.inTime}</td>
              <td>{record.outTime}</td>
              <td>{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default AttendanceTable;