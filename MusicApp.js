import React from 'react';
import { AlbumCards, PlaylistSidebar, PlayerControls, ArtistSection, SearchBar, RecommendationsPanel } from './components';

const MusicApp = () => {
  return (
    <div>
      <header>Music Streaming App</header>
      <SearchBar />
      <PlaylistSidebar />
      <AlbumCards />
      <ArtistSection />
      <PlayerControls />
      <RecommendationsPanel />
    </div>
  );
};

export default MusicApp;
