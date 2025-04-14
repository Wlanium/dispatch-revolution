"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { FaTaxi, FaTruck, FaPlaneDeparture, FaMapMarkerAlt } from "react-icons/fa";

const Button = ({ children, href }: { children: React.ReactNode; href?: string }) => (
  <a
    href={href || "#"}
    className="inline-block px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition text-sm font-medium"
  >
    {children}
  </a>
);

function FlipClock() {
  const [time, setTime] = useState<string>(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 10000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="fixed top-4 left-4 bg-white/80 text-slate-800 rounded-md px-3 py-1 text-sm font-mono shadow-md backdrop-blur">
      🕒 {time}
    </div>
  );
}

function DispatcherMap() {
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
}

export default function Page() {
  return (
    <main className="bg-gradient-to-br from-slate-900 to-slate-700 text-white">
      <FlipClock />

      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-20">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Dispatch Revolution 2025
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Für Taxiunternehmen, Kuriere und Flughafentransporte – smarter, schneller, effizienter.
        </motion.p>
        <Button href="#kontakt">Jetzt Pilotpartner werden</Button>
      </section>

      <section className="py-12 px-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">🗺️ Dispatcher Live Map (Demo)</h2>
        <DispatcherMap />
      </section>

      <section className="text-center py-20 px-6" id="kontakt">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Interesse an einer Zusammenarbeit?
        </motion.h2>
        <p className="text-slate-300 max-w-xl mx-auto mb-8">
          Schreib uns direkt eine Nachricht – oder trage dich als Pilotkunde ein.
        </p>
        <form
          action="https://formspree.io/f/mwkdjdle"
          method="POST"
          className="max-w-md mx-auto space-y-4 text-left"
        >
          <input
            type="text"
            name="name"
            placeholder="Dein Name"
            required
            className="w-full p-3 rounded border border-slate-500 bg-slate-800 text-white"
          />
          <input
            type="email"
            name="email"
            placeholder="Deine E-Mail"
            required
            className="w-full p-3 rounded border border-slate-500 bg-slate-800 text-white"
          />
          <textarea
            name="message"
            rows={4}
            placeholder="Deine Nachricht oder Idee"
            className="w-full p-3 rounded border border-slate-500 bg-slate-800 text-white"
          ></textarea>
          <Button>Abschicken</Button>
        </form>
      </section>

      <script async src="https://plausible.io/js/script.js" data-domain="dispatch-revolution.vercel.app"></script>
    </main>
  );
}
