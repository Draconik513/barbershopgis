// File: src/components/SearchHeader.jsx
import React, { useState } from 'react';

const SearchHeader = ({ 
  searchQuery, 
  setSearchQuery, 
  onLocateUser, 
  mapStyle, 
  onMapStyleChange,
  onToggleSidebar,
  isMobile,
  sidebarOpen
}) => {
  const [showMapMenu, setShowMapMenu] = useState(false);

  return (
    <div className="bg-gray-800 text-white p-4 flex items-center justify-between shadow-lg relative z-50">
      <div className="flex items-center">
        {isMobile && (
          <button 
            onClick={onToggleSidebar}
            className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors mr-3"
            aria-label="Toggle Sidebar"
          >
            <i className={`fas ${sidebarOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        )}
        <div className="mr-4">
          <i className="fas fa-scissors text-2xl text-blue-400"></i>
        </div>
        <h1 className="text-xl font-bold">Palu Barber Finder</h1>
      </div>
      
      <div className="flex-1 mx-8 max-w-2xl">
        <div className="relative">
          <input
            type="text"
            placeholder="Cari barbershop, layanan, atau lokasi..."
            className="w-full py-2 px-4 pr-10 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute right-3 top-2.5 text-gray-400">
            <i className="fas fa-search"></i>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button 
          onClick={onLocateUser}
          className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
          title="Lokasi Saya"
        >
          <i className="fas fa-location-arrow"></i>
        </button>
        
        <div className="relative">
          <button 
            onClick={() => setShowMapMenu(!showMapMenu)}
            className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
          >
            <i className="fas fa-layer-group"></i>
          </button>
          {showMapMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg py-1 z-50">
              <button 
                className={`block w-full text-left px-4 py-2 ${mapStyle === 'street' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
                onClick={() => {
                  onMapStyleChange('street');
                  setShowMapMenu(false);
                }}
              >
                <i className="fas fa-map mr-2"></i> Peta Jalan
              </button>
              <button 
                className={`block w-full text-left px-4 py-2 ${mapStyle === 'satellite' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
                onClick={() => {
                  onMapStyleChange('satellite');
                  setShowMapMenu(false);
                }}
              >
                <i className="fas fa-globe mr-2"></i> Satelit
              </button>
              <button 
                className={`block w-full text-left px-4 py-2 ${mapStyle === 'dark' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
                onClick={() => {
                  onMapStyleChange('dark');
                  setShowMapMenu(false);
                }}
              >
                <i className="fas fa-moon mr-2"></i> Mode Gelap
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchHeader;