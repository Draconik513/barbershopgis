// File: src/components/Sidebar.jsx
import React, { useState, useEffect } from 'react';

const Sidebar = ({ 
  barbershops, 
  onSelectBarber, 
  selectedBarber, 
  filters, 
  setFilters, 
  servicesList,
  onShowRoute,
  userLocation,
  onSortByDistance,
  isOpen,
  onToggle,
  isMobile
}) => {
  const [activeTab, setActiveTab] = useState('list');
  const [sortBy, setSortBy] = useState('default');

  // Effect untuk mengurutkan berdasarkan jarak jika userLocation ada
  useEffect(() => {
    if (sortBy === 'distance' && userLocation) {
      onSortByDistance(userLocation);
    }
  }, [sortBy, userLocation, onSortByDistance]);

  const toggleSidebar = () => {
    onToggle();
  };

  const handleServiceToggle = (service) => {
    const updatedServices = filters.services.includes(service)
      ? filters.services.filter(s => s !== service)
      : [...filters.services, service];
    
    setFilters({...filters, services: updatedServices});
  };

  const handlePriceRangeChange = (min, max) => {
    setFilters({...filters, priceRange: [min, max]});
  };

  // Hitung jarak antara dua titik koordinat (rumus Haversine)
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius bumi dalam km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return distance;
  };

  // STATE: TERTUTUP
  if (!isOpen) {
    return (
      <div className="bg-gray-800 text-white fixed left-0 top-0 h-full w-12 flex flex-col items-center py-4 z-50 pointer-events-auto">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-full hover:bg-gray-700 mb-4"
          aria-label="Buka Sidebar"
        >
          <i className="fas fa-bars"></i>
        </button>
        <button 
          className={`p-2 rounded-full hover:bg-gray-700 mb-2 ${activeTab === 'list' ? 'bg-gray-600' : ''}`}
          onClick={() => setActiveTab('list')}
          aria-label="Tab Daftar"
        >
          <i className="fas fa-list"></i>
        </button>
        <button 
          className={`p-2 rounded-full hover:bg-gray-700 ${activeTab === 'filter' ? 'bg-gray-600' : ''}`}
          onClick={() => setActiveTab('filter')}
          aria-label="Tab Filter"
        >
          <i className="fas fa-filter"></i>
        </button>
      </div>
    );
  }

  // STATE: TERBUKA
  return (
    <div className="bg-gray-800 text-white fixed left-0 top-0 w-80 h-full flex flex-col shadow-xl z-50 pointer-events-auto">
      <div className="p-4 border-b border-gray-700 flex justify-between items-center">
        <h2 className="text-xl font-bold">Palu Barber Finder</h2>
        <button 
          onClick={toggleSidebar}
          className="p-1 rounded-full hover:bg-gray-700"
          aria-label="Tutup Sidebar"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
      
      <div className="flex border-b border-gray-700">
        <button 
          className={`flex-1 py-3 text-center ${activeTab === 'list' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
          onClick={() => setActiveTab('list')}
        >
          <i className="fas fa-list mr-2"></i> Daftar Barbershop
        </button>
        <button 
          className={`flex-1 py-3 text-center ${activeTab === 'filter' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
          onClick={() => setActiveTab('filter')}
        >
          <i className="fas fa-filter mr-2"></i> Filter
        </button>
      </div>
      
      {/* Sort Options - hanya ditampilkan di tab list */}
      {activeTab === 'list' && (
        <div className="p-3 border-b border-gray-700 bg-gray-750">
          <label className="text-sm font-medium mr-2">Urutkan:</label>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-700 text-white text-sm p-1 rounded"
          >
            <option value="default">Default</option>
            <option value="rating">Rating Tertinggi</option>
            <option value="price-asc">Harga Terendah</option>
            <option value="price-desc">Harga Tertinggi</option>
            {userLocation && <option value="distance">Jarak Terdekat</option>}
          </select>
        </div>
      )}
      
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'list' ? (
          <div className="p-4">
            <div className="mb-4">
              <h3 className="font-semibold mb-2">
                Daftar Barbershop ({barbershops.length})
              </h3>
              <p className="text-sm text-gray-400">
                Temukan barbershop terbaik di Kota Palu
              </p>
            </div>
            
            <div className="space-y-3">
              {barbershops.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  <i className="fas fa-search fa-2x mb-2"></i>
                  <p>Tidak ada barbershop yang sesuai dengan filter</p>
                </div>
              ) : (
                barbershops.map(shop => {
                  // Hitung jarak jika userLocation ada
                  let distance = null;
                  if (userLocation) {
                    distance = calculateDistance(
                      userLocation[0], userLocation[1],
                      shop.lat, shop.lng
                    ).toFixed(1);
                  }
                  
                  return (
                    <div 
                      key={shop.id} 
                      className={`p-3 rounded-lg cursor-pointer transition-all ${selectedBarber?.id === shop.id ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                      onClick={() => onSelectBarber(shop)}
                    >
                      {/* Gambar Barbershop */}
                      
                      
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium">{shop.name}</h4>
                        <span className="flex items-center bg-gray-600 px-2 py-1 rounded text-xs">
                          <i className="fas fa-star text-yellow-400 mr-1"></i>
                          {shop.rating.toFixed(1)}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-300 mt-1">
                        <i className="fas fa-map-marker-alt mr-2 text-xs"></i>
                        <span className="truncate">{shop.address}</span>
                      </div>
                      
                      {/* Tampilkan hari operasional */}
                      <div className="flex items-center text-xs text-gray-400 mt-1">
                        <i className="fas fa-calendar mr-2"></i>
                        <span>{shop.operationalDays}</span>
                      </div>
                      
                      {/* Tampilkan fasilitas utama */}
                      {shop.facilities && shop.facilities.length > 0 && (
                        <div className="flex items-center text-xs text-gray-400 mt-1">
                          <i className="fas fa-couch mr-2"></i>
                          <span className="truncate">
                            {shop.facilities.slice(0, 2).join(', ')}
                            {shop.facilities.length > 2 && ` +${shop.facilities.length - 2}`}
                          </span>
                        </div>
                      )}
                      
                      {/* Tampilkan jarak jika tersedia */}
                      {distance && (
                        <div className="flex items-center text-xs text-gray-400 mt-1">
                          <i className="fas fa-route mr-2"></i>
                          <span>{distance} km dari lokasi Anda</span>
                        </div>
                      )}
                      
                      {/* Indikator Kepadatan */}
                      <div className="mt-1">
                        <span className={`text-xs px-2 py-1 rounded ${
                          shop.density === 'ramai' ? 'bg-red-500 text-white' : 
                          shop.density === 'sedang' ? 'bg-yellow-500 text-black' : 
                          'bg-green-500 text-white'
                        }`}>
                          {shop.density === 'ramai' ? 'Ramai' : shop.density === 'sedang' ? 'Sedang' : 'Sepi'}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-2">
                        {shop.services.slice(0, 3).map(service => (
                          <span key={service} className="bg-gray-600 text-xs px-2 py-1 rounded">
                            {service}
                          </span>
                        ))}
                        {shop.services.length > 3 && (
                          <span className="bg-gray-600 text-xs px-2 py-1 rounded">
                            +{shop.services.length - 3}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex justify-between items-center mt-2">
                        <div className="text-sm">
                          <span className="text-green-400">
                            Rp {shop.priceRange[0].toLocaleString('id-ID')} - Rp {shop.priceRange[1].toLocaleString('id-ID')}
                          </span>
                        </div>
                        
                        {userLocation && (
                          <button 
                            className="text-xs bg-blue-500 hover:bg-blue-400 px-2 py-1 rounded"
                            onClick={(e) => {
                              e.stopPropagation();
                              onShowRoute(shop);
                            }}
                          >
                            <i className="fas fa-route mr-1"></i> Rute
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ) : (
          <div className="p-4">
            <h3 className="font-semibold mb-4">Filter Pencarian</h3>
            
            <div className="space-y-6">
              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <div className="flex space-x-2">
                  <button 
                    className={`flex-1 py-2 rounded ${filters.status === 'all' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                    onClick={() => setFilters({...filters, status: 'all'})}
                  >
                    Semua
                  </button>
                  <button 
                    className={`flex-1 py-2 rounded ${filters.status === 'Buka' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                    onClick={() => setFilters({...filters, status: 'Buka'})}
                  >
                    Buka
                  </button>
                  <button 
                    className={`flex-1 py-2 rounded ${filters.status === 'Tutup' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                    onClick={() => setFilters({...filters, status: 'Tutup'})}
                  >
                    Tutup
                  </button>
                </div>
              </div>
              
              {/* Price Range Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Rentang Harga: Rp {filters.priceRange[0].toLocaleString('id-ID')} - Rp {filters.priceRange[1].toLocaleString('id-ID')}
                </label>
                <div className="relative pt-1">
                  <input
                    type="range"
                    min="0"
                    max="100000"
                    step="10000"
                    value={filters.priceRange[0]}
                    onChange={(e) => handlePriceRangeChange(parseInt(e.target.value), filters.priceRange[1])}
                    className="w-full"
                  />
                  <input
                    type="range"
                    min="0"
                    max="100000"
                    step="10000"
                    value={filters.priceRange[1]}
                    onChange={(e) => handlePriceRangeChange(filters.priceRange[0], parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
              
              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">Rating Minimal</label>
                <div className="flex space-x-2">
                  {[0, 2, 4, 6, 8].map(rating => (
                    <button
                      key={rating}
                      className={`flex-1 py-2 rounded ${filters.rating === rating ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                      onClick={() => setFilters({...filters, rating: rating})}
                    >
                      {rating === 0 ? 'Semua' : `${rating}+`}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Services Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">Layanan</label>
                <div className="grid grid-cols-2 gap-2">
                  {servicesList.map(service => (
                    <div
                      key={service}
                      className={`p-2 rounded cursor-pointer ${filters.services.includes(service) ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                      onClick={() => handleServiceToggle(service)}
                    >
                      <div className="flex items-center">
                        <span className="text-sm">{service}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Density Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">Kepadatan</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    className={`p-2 rounded ${filters.density === 'all' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                    onClick={() => setFilters({...filters, density: 'all'})}
                  >
                    Semua
                  </button>
                  <button
                    className={`p-2 rounded ${filters.density === 'sepi' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                    onClick={() => setFilters({...filters, density: 'sepi'})}
                  >
                    Sepi
                  </button>
                  <button
                    className={`p-2 rounded ${filters.density === 'sedang' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                    onClick={() => setFilters({...filters, density: 'sedang'})}
                  >
                    Sedang
                  </button>
                  <button
                    className={`p-2 rounded ${filters.density === 'ramai' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                    onClick={() => setFilters({...filters, density: 'ramai'})}
                  >
                    Ramai
                  </button>
                </div>
              </div>
              
              {/* Reset Filters */}
              <button
                className="w-full py-2 bg-red-600 hover:bg-red-500 rounded"
                onClick={() => setFilters({
                  status: 'all',
                  services: [],
                  priceRange: [0, 100000],
                  rating: 0,
                  density: 'all'
                })}
              >
                Reset Filter
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-gray-700 text-xs text-gray-400">
        <p>© 2023 Palu Barber Finder - Temukan barbershop terbaik di Kota Palu</p>
      </div>
    </div>
  );
};

export default Sidebar;