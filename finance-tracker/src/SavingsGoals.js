import React from 'react';

const SavingsGoals = ({ goals = [] }) => {
  return (
    <section className="savings-goals">
      <h2>Savings Goals</h2>
      <ul>
        {goals.map(goal => (
          <li key={goal.id}>
            <strong>{goal.name}</strong>
            <p>Target: ${goal.target}</p>
            <p>Saved: ${goal.saved}</p>
            <p>Progress: {((goal.saved / goal.target) * 100).toFixed(2)}%</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SavingsGoals;