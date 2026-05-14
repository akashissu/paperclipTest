import React from 'react';
import './App.css';
import ServiceCards from './components/ServiceCards';
import MechanicProfiles from './components/MechanicProfiles';
import BookingCalendar from './components/BookingCalendar';
import PricingSummary from './components/PricingSummary';
import VehicleDetailsForm from './components/VehicleDetailsForm';
import AppointmentHistory from './components/AppointmentHistory';

function App() {
  return (
    <div className="App">
      <h1>Vehicle Service Booking</h1>
      <ServiceCards />
      <MechanicProfiles />
      <BookingCalendar />
      <PricingSummary />
      <VehicleDetailsForm />
      <AppointmentHistory />
    </div>
  );
}

export default App;