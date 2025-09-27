import {
  MapPin,
  Clock,
  Star,
  Scissors,
  Wifi,
  Coffee,
  Car,
  Snowflake,
} from "lucide-react";

const BarberCard = ({ barber, isSelected, onClick }) => {
  // Ikon untuk fasilitas
  const getFacilityIcon = (facility) => {
    switch (facility) {
      case "AC":
        return <Snowflake size={12} className="text-blue-400 mr-1" />;
      case "Free WiFi":
        return <Wifi size={12} className="text-green-400 mr-1" />;
      case "Parkir Luas":
        return <Car size={12} className="text-yellow-400 mr-1" />;
      case "Minuman Gratis":
        return <Coffee size={12} className="text-brown-400 mr-1" />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`p-4 rounded-lg mb-3 cursor-pointer transition-all duration-200 ${
        isSelected
          ? "bg-accent-red/20 border-l-4 border-accent-red"
          : "bg-dark-200 hover:bg-dark-300"
      }`}
      onClick={onClick}
    >
      {/* Gambar Barbershop dengan Carousel */}
      <div className="relative h-40 mb-3 rounded-md overflow-hidden">
        <img
          src={barber.images[0]}
          alt={barber.name}
          className="w-full h-full object-cover"
        />
        {barber.images.length > 1 && (
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
            1/{barber.images.length}
          </div>
        )}
      </div>

      <div className="flex justify-between items-start">
        <h3 className="font-bold text-white text-lg">{barber.name}</h3>
        <div className="flex items-center bg-accent-gold/10 px-2 py-1 rounded">
          <Star size={14} className="text-accent-gold mr-1" />
          <span className="text-accent-gold text-sm">{barber.rating}</span>
        </div>
      </div>

      <div className="flex items-center mt-2 text-gray-400">
        <MapPin size={14} className="mr-2" />
        <span className="text-sm">{barber.address}</span>
      </div>

      <div className="flex items-center mt-2 text-gray-400">
        <Clock size={14} className="mr-2" />
        <span className="text-sm">
          {barber.operationalDays} • {barber.operationalHours}
        </span>
      </div>

      {/* Fasilitas */}
      {barber.facilities && barber.facilities.length > 0 && (
        <div className="mt-2">
          <div className="flex flex-wrap gap-1">
            {barber.facilities.slice(0, 3).map((facility, index) => (
              <span
                key={index}
                className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded flex items-center"
              >
                {getFacilityIcon(facility)}
                {facility}
              </span>
            ))}
            {barber.facilities.length > 3 && (
              <span className="text-xs bg-dark-300 text-gray-400 px-2 py-1 rounded">
                +{barber.facilities.length - 3} fasilitas
              </span>
            )}
          </div>
        </div>
      )}

      <div className="mt-2 flex flex-wrap gap-1">
        {barber.services.slice(0, 3).map((service, index) => (
          <span
            key={index}
            className="text-xs bg-dark-300 text-gray-400 px-2 py-1 rounded"
          >
            {service}
          </span>
        ))}
        {barber.services.length > 3 && (
          <span className="text-xs bg-dark-300 text-gray-400 px-2 py-1 rounded">
            +{barber.services.length - 3} layanan
          </span>
        )}
      </div>

      <div className="mt-3 flex justify-between items-center">
        <span className="text-accent-gold font-medium">
          Rp {barber.priceRange[0].toLocaleString("id-ID")} - Rp{" "}
          {barber.priceRange[1].toLocaleString("id-ID")}
        </span>
        <div className="flex items-center text-gray-400 text-sm">
          <Scissors size={14} className="mr-1" />
          {barber.services.length} layanan
        </div>
      </div>
    </div>
  );
};

export default BarberCard;
