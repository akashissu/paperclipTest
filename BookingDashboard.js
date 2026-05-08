import React from 'react';
import { DestinationSearch, PackageCards, HotelListings, BookingSummaryPanel, ItinerarySection, ReviewsSection, ProfileArea } from './components';

const BookingDashboard = () => {
  return (
    <div>
      <header>Travel Booking Dashboard</header>
      <DestinationSearch />
      <PackageCards />
      <HotelListings />
      <BookingSummaryPanel />
      <ItinerarySection />
      <ReviewsSection />
      <ProfileArea />
    </div>
  );
};

export default BookingDashboard;
