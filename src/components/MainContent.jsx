import React from 'react';
import FeaturedTitles from './FeaturedTitles';
import AuthorCards from './AuthorCards';
import BorrowingHistory from './BorrowingHistory';

function MainContent() {
  return (
    <main className="main-content">
      <FeaturedTitles />
      <AuthorCards />
      <BorrowingHistory />
    </main>
  );
}

export default MainContent;