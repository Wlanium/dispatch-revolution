import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const DispatcherMap = () => {
  const [vehicles, setVehicles] = useState([
    { id: 1, name: "Taxi Alpha", lat: 52.52, lng: 13.405, status: "verfügbar" },
    { id: 2, name: "Sprinter Bravo", lat: 52.515, lng: 13.395, status: "unterwegs" },
    { id: 3, name: "Airport Shuttle", lat: 52.51, lng: 13.42, status: "wartend" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => ({
          ...v,
          lat: v.lat + (Math.random() - 0.5) * 0.002,
          lng: v.lng + (Math.random() - 0.5) * 0.002,
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[400px] rounded-xl overflow-hidden shadow-lg">
      <MapContainer center={[52.52, 13.405]} zoom={13} scrollWheelZoom={false} className="h-full w-full z-0">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {vehicles.map((v) => (
          <Marker
            key={v.id}
            position={[v.lat, v.lng]}
            icon={L.divIcon({ className: "bg-blue-600 text-white rounded-full px-2 py-1 text-xs", html: v.name })}
          >
            <Popup>
              <strong>{v.name}</strong>
              <br />Status: {v.status}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default DispatcherMap;
