// Perbaikan hanya pada kode MainApp.jsx untuk menambahkan operationalDays di fetchBarbershops
// dan menambahkan enableHighAccuracy: true di handleLocateUser untuk meningkatkan akurasi lokasi.
// Kode lainnya tidak diubah.

import React, { useState, useEffect, useCallback } from "react";
import MapComponent from "../components/MapComponent";
import Sidebar from "../components/Sidebar";
import SearchHeader from "../components/SearchHeader";
import Toast from "../components/Toast";
import { supabase } from "../lib/supabase";
import { paluCoordinates, paluBoundaries } from "../data/mapData";
import { checkBarbershopStatus } from "../lib/utils";

function MainApp() {
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [allBarbershops, setAllBarbershops] = useState([]);
  const [filteredShops, setFilteredShops] = useState([]);
  const [filters, setFilters] = useState({
    status: "all",
    services: [],
    priceRange: [0, 100000],
    rating: 0,
    density: "all",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [mapCenter, setMapCenter] = useState(paluCoordinates.center);
  const [mapZoom, setMapZoom] = useState(13);
  const [mapStyle, setMapStyle] = useState("street");
  const [userLocation, setUserLocation] = useState(null);
  const [routeToBarber, setRouteToBarber] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [toast, setToast] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [isLoading, setIsLoading] = useState(true);

  // Fungsi untuk menampilkan toast
  const showToast = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Deteksi ukuran layar
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fungsi untuk menghitung jarak antara dua titik
  const calculateDistance = useCallback((lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius bumi dalam km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }, []);

  // Fungsi untuk mengurutkan berdasarkan jarak
  const sortByDistance = useCallback(
    (location) => {
      const shopsWithDistance = filteredShops.map((shop) => ({
        ...shop,
        distance: calculateDistance(
          location[0],
          location[1],
          shop.lat,
          shop.lng
        ),
      }));

      const sortedShops = [...shopsWithDistance].sort(
        (a, b) => a.distance - b.distance
      );
      setFilteredShops(sortedShops);
    },
    [filteredShops, calculateDistance]
  );

  // Ambil data dari Supabase
  useEffect(() => {
    const fetchBarbershops = async () => {
      try {
        setIsLoading(true);
        const { data, error } = await supabase.from("barbershops").select("*");

        if (error) throw error;

        // Update status berdasarkan jam operasional
        const updatedData = data.map((shop) => ({
          ...shop,
          status: checkBarbershopStatus(shop.operational_hours),
          // Pastikan properti sesuai dengan yang diharapkan komponen
          operationalHours: shop.operational_hours,
          operationalDays: shop.operational_days,
          priceRange: shop.price_range,
          busyHours: shop.busy_hours || [],
        }));

        setAllBarbershops(updatedData);
        setFilteredShops(updatedData);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching barbershops:", error.message);
        showToast("Error loading data: " + error.message, "error");
        setIsLoading(false);
      }
    };

    fetchBarbershops();

    // Subscribe to real-time updates
    const subscription = supabase
      .channel("barbershops-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "barbershops" },
        (payload) => {
          console.log("Change received!", payload);
          fetchBarbershops();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Filter barbershops berdasarkan filters dan search query
  useEffect(() => {
    if (allBarbershops.length === 0) return;

    let result = [...allBarbershops];

    // Filter by status
    if (filters.status !== "all") {
      result = result.filter((shop) => shop.status === filters.status);
    }

    // Filter by services
    if (filters.services.length > 0) {
      result = result.filter((shop) =>
        filters.services.some((service) => shop.services.includes(service))
      );
    }

    // Filter by price range
    result = result.filter(
      (shop) =>
        shop.priceRange[0] <= filters.priceRange[1] &&
        shop.priceRange[1] >= filters.priceRange[0]
    );

    // Filter by rating
    if (filters.rating > 0) {
      result = result.filter((shop) => shop.rating >= filters.rating);
    }

    // Filter by density
    if (filters.density !== "all") {
      result = result.filter((shop) => shop.density === filters.density);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (shop) =>
          shop.name.toLowerCase().includes(query) ||
          shop.address.toLowerCase().includes(query) ||
          (shop.services &&
            shop.services.some((service) =>
              service.toLowerCase().includes(query)
            ))
      );
    }

    // Urutkan berdasarkan jarak jika userLocation ada
    if (userLocation) {
      const shopsWithDistance = result.map((shop) => ({
        ...shop,
        distance: calculateDistance(
          userLocation[0],
          userLocation[1],
          shop.lat,
          shop.lng
        ),
      }));

      result = [...shopsWithDistance].sort((a, b) => a.distance - b.distance);
    }

    setFilteredShops(result);
  }, [filters, searchQuery, userLocation, calculateDistance, allBarbershops]);

  const handleSelectBarber = useCallback(
    (barber) => {
      setSelectedBarber(barber);
      setMapCenter([barber.lat, barber.lng]);
      setMapZoom(16);
      setRouteToBarber(null);
      setRouteInfo(null);

      if (isMobile) {
        setSidebarOpen(false);
      }
    },
    [isMobile]
  );

  const handleMarkerClick = useCallback(
    (barber) => {
      handleSelectBarber(barber);
    },
    [handleSelectBarber]
  );

  const handleLocateUser = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation([latitude, longitude]);
          setMapCenter([latitude, longitude]);
          setMapZoom(15);
          showToast("Lokasi Anda berhasil ditemukan", "success");
        },
        (error) => {
          console.error("Error getting location:", error);
          showToast(
            "Tidak dapat mengakses lokasi. Pastikan GPS aktif dan izin diberikan.",
            "error"
          );
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      showToast("Browser tidak mendukung geolokasi", "error");
    }
  }, []);

  const handleShowRoute = useCallback(
    (barber) => {
      if (userLocation) {
        setRouteToBarber({
          from: userLocation,
          to: [barber.lat, barber.lng],
          barberName: barber.name,
        });
        setSelectedBarber(barber);
        showToast("Menghitung rute ke " + barber.name);
      } else {
        showToast("Silakan aktifkan lokasi Anda terlebih dahulu", "warning");
      }
    },
    [userLocation]
  );

  const handleRouteCalculated = useCallback((distance, time) => {
    setRouteInfo({ distance, time });
    showToast(`Rute ditemukan: ${distance} km, ${time} menit`, "success");
  }, []);

  const handleMapStyleChange = useCallback((style) => {
    setMapStyle(style);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen(!sidebarOpen);
  }, [sidebarOpen]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-white text-xl">Memuat data barbershop...</div>
      </div>
    );
  }

  return (
    <div className="relative h-screen flex flex-col bg-gray-900">
      <SearchHeader
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onLocateUser={handleLocateUser}
        mapStyle={mapStyle}
        onMapStyleChange={handleMapStyleChange}
        onToggleSidebar={toggleSidebar}
        isMobile={isMobile}
        sidebarOpen={sidebarOpen}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          barbershops={filteredShops}
          onSelectBarber={handleSelectBarber}
          selectedBarber={selectedBarber}
          filters={filters}
          setFilters={setFilters}
          servicesList={[
            "Potong Rambut",
            "Cukur Rambut",
            "Pewarnaan Rambut",
            "Pijat",
            "Facial",
            "Keramas",
            "Styling",
            "Trimming Jenggot",
            "Smoothing",
            "Rebonding",
            "Hair Spa",
            "Creambath",
            "Masker Rambut",
            "Pedicure",
            "Manicure",
          ]}
          onShowRoute={handleShowRoute}
          userLocation={userLocation}
          onSortByDistance={sortByDistance}
          isOpen={sidebarOpen}
          onToggle={toggleSidebar}
          isMobile={isMobile}
        />

        <div className="flex-1 relative">
          <MapComponent
            barbershops={filteredShops}
            selectedBarber={selectedBarber}
            onMarkerClick={handleMarkerClick}
            center={mapCenter}
            zoom={mapZoom}
            mapStyle={mapStyle}
            userLocation={userLocation}
            routeToBarber={routeToBarber}
            cityBoundaries={paluBoundaries}
            onRouteCalculated={handleRouteCalculated}
          />

          {/* Route Info Panel */}
          {routeInfo && (
            <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg z-10 max-w-xs">
              <h3 className="font-bold text-lg mb-2">Informasi Rute</h3>
              <div className="space-y-2">
                <p>
                  <strong>Jarak:</strong> {routeInfo.distance} km
                </p>
                <p>
                  <strong>Perkiraan Waktu:</strong> {routeInfo.time} menit
                </p>
                <p>
                  <strong>Tujuan:</strong> {routeToBarber.barberName}
                </p>
              </div>
              <button
                onClick={() => {
                  setRouteInfo(null);
                  setRouteToBarber(null);
                }}
                className="mt-3 bg-red-500 text-white px-3 py-1 rounded text-sm"
              >
                Tutup Rute
              </button>
            </div>
          )}

          {/* Link to Admin Panel */}
          {sidebarOpen && (
            <div className="absolute bottom-4 left-30 z-10 transition-all duration-300">
              <a
                href="/admin"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors flex items-center"
              >
                <i className="fas fa-cog mr-2"></i> Admin Panel
              </a>
            </div>
          )}

          {!sidebarOpen && (
            <div className="absolute bottom-4 left-4 z-10">
              <a
                href="/admin"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors flex items-center"
              >
                <i className="fas fa-cog mr-2 ml-6"></i> Admin Panel
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default MainApp;