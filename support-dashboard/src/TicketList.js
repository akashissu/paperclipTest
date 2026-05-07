import React from 'react';

const TicketList = ({ tickets = [] }) => {
  return (
    <section className="ticket-list">
      <h2>Tickets</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Last Update</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map(ticket => (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td>{ticket.subject}</td>
              <td>{ticket.status}</td>
              <td>{ticket.lastUpdate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default TicketList;