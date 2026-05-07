import React from 'react';

const ResponseStats = ({ stats = {} }) => {
  const { avgResponseTime = '--', resolutionRate = '--%' } = stats;

  return (
    <section className="response-stats">
      <h2>Response Statistics</h2>
      <p>Average Response Time: {avgResponseTime}</p>
      <p>Resolution Rate: {resolutionRate}</p>
    </section>
  );
};

export default ResponseStats;