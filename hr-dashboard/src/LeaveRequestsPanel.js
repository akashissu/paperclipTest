import React from 'react';

const LeaveRequestsPanel = ({ requests = [] }) => {
  return (
    <section className="leave-requests-panel">
      <h2>Leave Requests</h2>
      <ul>
        {requests.map(request => (
          <li key={request.id}>
            <strong>{request.employee}</strong>
            <p>Type: {request.type}</p>
            <p>Duration: {request.duration}</p>
            <button>Approve</button>
            <button>Reject</button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default LeaveRequestsPanel;