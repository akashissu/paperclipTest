import React from 'react';
import './App.css';
import PointsSummary from './components/PointsSummary';
import RewardsCards from './components/RewardsCards';
import RedemptionHistory from './components/RedemptionHistory';
import MembershipTiers from './components/MembershipTiers';
import OfferBanners from './components/OfferBanners';
import AccountSettings from './components/AccountSettings';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Rewards & Loyalty Dashboard</h1>
      </header>
      <main>
        <PointsSummary />
        <RewardsCards />
        <RedemptionHistory />
        <MembershipTiers />
        <OfferBanners />
        <AccountSettings />
      </main>
    </div>
  );
}

export default App;