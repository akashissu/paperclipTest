import React from 'react';

const StudentCards = () => {
  // Simulated student data
  const students = [
    { id: 1, name: 'Alice', grade: 'A' },
    { id: 2, name: 'Bob', grade: 'B' },
    { id: 3, name: 'Charlie', grade: 'C' }
  ];

  return (
    <div>
      <h2>Student Cards</h2>
      {students.map(student => (
        <div key={student.id}>
          <p>Name: {student.name}</p>
          <p>Grade: {student.grade}</p>
        </div>
      ))}
    </div>
  );
};

export default StudentCards;
