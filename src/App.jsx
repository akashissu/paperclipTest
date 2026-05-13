import React from 'react';
import HabitCard from './components/HabitCard';
import ProgressTracker from './components/ProgressTracker';
import StreakStats from './components/StreakStats';
import CalendarView from './components/CalendarView';
import RemindersPanel from './components/RemindersPanel';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Habit Tracker</h1>
      <div className="dashboard">
        <HabitCard />
        <ProgressTracker />
        <StreakStats />
        <CalendarView />
        <RemindersPanel />
      </div>
    </div>
  );
}

export default App;