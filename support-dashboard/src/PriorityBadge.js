import React from 'react';

const PriorityBadge = ({ level = 'low' }) => {
  const badgeClass = `priority-badge priority-${level}`;

  return <span className={badgeClass}>{level.toUpperCase()}</span>;
};

export default PriorityBadge;