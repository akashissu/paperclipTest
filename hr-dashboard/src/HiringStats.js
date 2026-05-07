import React from 'react';

const HiringStats = ({ stats = {} }) => {
  const { openPositions = 0, candidates = 0, successRate = '--%' } = stats;

  return (
    <section className="hiring-stats">
      <h2>Hiring Statistics</h2>
      <p>Open Positions: {openPositions}</p>
      <p>Candidates: {candidates}</p>
      <p>Success Rate: {successRate}</p>
    </section>
  );
};

export default HiringStats;