// File: src/components/BarberPopup.jsx
import React, { useState } from 'react';

const BarberPopup = ({ data }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === data.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? data.images.length - 1 : prevIndex - 1
    );
  };

  // Ikon untuk fasilitas
  const getFacilityIcon = (facility) => {
    switch(facility) {
      case 'AC': return <i className="fas fa-snowflake text-blue-500 mr-2"></i>;
      case 'Free WiFi': return <i className="fas fa-wifi text-green-500 mr-2"></i>;
      case 'Parkir Luas': return <i className="fas fa-parking text-yellow-500 mr-2"></i>;
      case 'TV': return <i className="fas fa-tv text-purple-500 mr-2"></i>;
      case 'Minuman Gratis': return <i className="fas fa-coffee text-brown-500 mr-2"></i>;
      case 'Ruang Tunggu Nyaman': return <i className="fas fa-couch text-orange-500 mr-2"></i>;
      case 'Toilet Bersih': return <i className="fas fa-restroom text-teal-500 mr-2"></i>;
      case 'Musik': return <i className="fas fa-music text-pink-500 mr-2"></i>;
      case 'Majalah': return <i className="fas fa-book text-red-500 mr-2"></i>;
      case 'Konsultasi Gratis': return <i className="fas fa-comments text-indigo-500 mr-2"></i>;
      default: return <i className="fas fa-check-circle text-gray-500 mr-2"></i>;
    }
  };

  // Menampilkan 3 gambar thumbnail di bawah gambar utama
  const displayThumbnails = data.images.slice(0, 3);

  return (
    <div className="w-80">
      <div className="relative">
        <img 
          src={data.images[currentImageIndex]} 
          alt={data.name} 
          className="w-full h-48 object-cover rounded-t-md"
        />
        
        {data.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </>
        )}
        
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
          {currentImageIndex + 1} / {data.images.length}
        </div>
      </div>
      
      {/* Thumbnail images */}
      {data.images.length > 1 && (
        <div className="flex justify-center space-x-1 mt-2">
          {displayThumbnails.map((image, index) => (
            <img 
              key={index}
              src={image} 
              alt={`Thumbnail ${index + 1}`}
              className={`w-12 h-12 object-cover rounded cursor-pointer ${currentImageIndex === index ? 'border-2 border-blue-500' : 'opacity-70'}`}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
          {data.images.length > 3 && (
            <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-xs">
              +{data.images.length - 3}
            </div>
          )}
        </div>
      )}
      
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1">{data.name}</h3>
        
        <div className="flex items-center mb-2">
          <span className={`px-2 py-1 rounded-full text-xs ${data.status === 'Buka' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {data.status}
          </span>
          <div className="flex items-center ml-2">
            <i className="fas fa-star text-yellow-400 mr-1"></i>
            <span className="text-sm">{data.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-500 ml-1">({data.reviews} ulasan)</span>
          </div>
          
          {/* Indikator Kepadatan */}
          <div className={`ml-2 px-2 py-1 rounded-full text-xs ${
            data.density === 'ramai' ? 'bg-red-100 text-red-800' : 
            data.density === 'sedang' ? 'bg-yellow-100 text-yellow-800' : 
            'bg-green-100 text-green-800'
          }`}>
            {data.density === 'ramai' ? 'Ramai' : data.density === 'sedang' ? 'Sedang' : 'Sepi'}
          </div>
        </div>
        
        {/* Hari Operasional */}
        <div className="mb-2">
          <div className="flex items-center">
            <i className="fas fa-calendar text-gray-500 mr-2"></i>
            <span className="text-sm">{data.operationalDays}</span>
          </div>
        </div>
        
        <div className="mb-2">
          <div className="flex items-center">
            <i className="fas fa-clock text-gray-500 mr-2"></i>
            <span className="text-sm">{data.operationalHours}</span>
          </div>
        </div>
        
        {/* Info Jam Sibuk */}
        {data.busyHours && data.busyHours.length > 0 && (
          <div className="mb-2">
            <span className="font-semibold text-sm">Jam Sibuk:</span>
            <div className="mt-1">
              {data.busyHours.map((time, index) => (
                <span key={index} className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded mr-1">
                  {time}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Fasilitas */}
        {data.facilities && data.facilities.length > 0 && (
          <div className="mb-2">
            <span className="font-semibold text-sm">Fasilitas:</span>
            <div className="mt-1 grid grid-cols-2 gap-1">
              {data.facilities.map((facility, index) => (
                <div key={index} className="flex items-center text-xs">
                  {getFacilityIcon(facility)}
                  {facility}
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="mb-2">
          <span className="font-semibold text-sm">Layanan:</span>
          <div className="flex flex-wrap gap-1 mt-1">
            {data.services.slice(0, 6).map((service, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                {service}
              </span>
            ))}
            {data.services.length > 6 && (
              <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                +{data.services.length - 6}
              </span>
            )}
          </div>
        </div>
        
        <div className="mb-2">
          <span className="font-semibold text-sm">Harga:</span>
          <span className="text-sm ml-1 text-green-600">
            Rp {data.priceRange[0].toLocaleString('id-ID')} - Rp {data.priceRange[1].toLocaleString('id-ID')}
          </span>
        </div>
        
        <div className="flex justify-between items-center mt-3">
          <a 
            href={`tel:${data.phone}`}
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-2 rounded flex items-center"
          >
            <i className="fas fa-phone mr-2"></i> Hubungi
          </a>
          
          <a 
            href={data.website} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm px-3 py-2 rounded flex items-center"
          >
            <i className="fas fa-globe mr-2"></i> Website
          </a>
        </div>
      </div>
    </div>
  );
};

export default BarberPopup;