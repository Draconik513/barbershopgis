// File: src/components/MapComponent.jsx
import React, { useRef, useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Polygon, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import BarberPopup from './BarberPopup';

// Fix for default markers
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Custom icons - berbeda berdasarkan status (buka/hijau, tutup/merah)
const createBarberIcon = (rating, isSelected = false, status = "Buka") => {
  const size = isSelected ? [35, 35] : [30, 30];
  const color = status === "Buka" ? (isSelected ? '#3b82f6' : '#10b981') : '#ef4444';
  
  return new L.Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size[0]}" height="${size[1]}">
        <circle cx="12" cy="12" r="10" fill="${color}" stroke="white" stroke-width="2"/>
        <text x="12" y="16" text-anchor="middle" fill="white" font-size="10">${rating.toFixed(1)}</text>
      </svg>
    `)}`,
    iconSize: size,
    iconAnchor: [size[0] / 2, size[1] / 2],
    popupAnchor: [0, -size[1] / 2],
    className: 'barber-marker'
  });
};

const userIcon = new L.Icon({
  iconUrl: `data:image/svg+xml;base64,${btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="30" height="30">
      <circle cx="12" cy="12" r="10" fill="#10b981" stroke="white" stroke-width="2"/>
      <text x="12" y="16" text-anchor="middle" fill="white" font-size="10">Anda</text>
    </svg>
  `)}`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -15],
});

// Routing component dengan estimasi waktu dan jarak
const Routing = ({ from, to, onRouteCalculated }) => {
  const map = useMap();
  
  useEffect(() => {
    if (!from || !to) return;
    
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(from[0], from[1]),
        L.latLng(to[0], to[1])
      ],
      routeWhileDragging: false,
      lineOptions: {
        styles: [{ color: '#3b82f6', weight: 5 }]
      },
      createMarker: () => null, // Hide default markers
      show: false, // Hide instructions panel
    }).addTo(map);
    
    routingControl.on('routesfound', function(e) {
      const routes = e.routes;
      if (routes && routes.length > 0) {
        const route = routes[0];
        const distance = (route.summary.totalDistance / 1000).toFixed(1); // dalam km
        const time = Math.ceil(route.summary.totalTime / 60); // dalam menit
        
        if (onRouteCalculated) {
          onRouteCalculated(distance, time);
        }
      }
    });
    
    return () => {
      map.removeControl(routingControl);
    };
  }, [map, from, to, onRouteCalculated]);
  
  return null;
};

// Map controller for centering and zooming
const MapController = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  
  return null;
};

const MapComponent = ({ 
  barbershops, 
  selectedBarber, 
  onMarkerClick, 
  center, 
  zoom, 
  mapStyle,
  userLocation,
  routeToBarber,
  cityBoundaries,
  onRouteCalculated
}) => {
  const mapRef = useRef();
  
  // Tile layers
  const tileLayers = {
    street: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
  };
  
  const attribution = {
    street: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    satellite: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    dark: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
  };

  return (
    <MapContainer 
      center={center} 
      zoom={zoom} 
      style={{ height: '100%', width: '100%' }}
      ref={mapRef}
      zoomControl={false}
    >
      <TileLayer
        attribution={attribution[mapStyle]}
        url={tileLayers[mapStyle]}
      />
      
      {/* City boundaries */}
      {cityBoundaries && (
        <Polygon 
          positions={cityBoundaries} 
          color="#3b82f6" 
          fillOpacity={0.1} 
          weight={2}
        />
      )}
      
      {/* Render barbershops */}
      {barbershops.map(shop => (
        <Marker
          key={shop.id}
          position={[shop.lat, shop.lng]}
          icon={createBarberIcon(shop.rating, selectedBarber?.id === shop.id, shop.status)}
          eventHandlers={{
            click: () => onMarkerClick(shop),
          }}
        >
          <Popup>
            <BarberPopup data={shop} />
          </Popup>
        </Marker>
      ))}
      
      {/* User location */}
      {userLocation && (
        <Marker position={userLocation} icon={userIcon}>
          <Popup>Lokasi Anda</Popup>
        </Marker>
      )}
      
      {/* Routing */}
      {routeToBarber && (
        <Routing 
          from={routeToBarber.from} 
          to={routeToBarber.to} 
          onRouteCalculated={onRouteCalculated}
        />
      )}
      
      <MapController center={center} zoom={zoom} />
    </MapContainer>
  );
};

export default MapComponent;