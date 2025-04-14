"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { FaTaxi, FaTruck, FaPlaneDeparture, FaMapMarkerAlt } from "react-icons/fa";
import FlybyVito from "../components/FlybyVito"

const DispatcherMap = dynamic(() => import("../components/DispatcherMap"), { ssr: false });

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

function DispatcherSimulator() {
  const [logs, setLogs] = useState<string[]>([]);
  const [counter, setCounter] = useState(0);
  const fakeTasks = [
    "Neuer Fahrgast am Flughafen",
    "Stornierung durch Kunde 420",
    "Rollstuhltransport geplant",
    "Dispatcher priorisiert Eilfahrt",
    "Leerlauf in Zone Ost erkannt – Umverteilung gestartet",
    "Pooling-Option aktiviert für Tour 17",
    "Verspätung kompensiert durch Route B"
  ];
  const handleDispatch = () => {
    const task = fakeTasks[Math.floor(Math.random() * fakeTasks.length)];
    setLogs((prev) => [task, ...prev.slice(0, 4)]);
    setCounter(counter + 1);
  };
  return (
    <div className="bg-white/10 rounded-xl p-6 backdrop-blur text-left">
      <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
        <FaMapMarkerAlt /> Dispatcher-Simulator (Fake)
      </h3>
      <p className="text-sm mb-4 text-slate-300">
        Simuliere Dispatcher-Entscheidungen per Klick – zur Demo oder als Gesprächs-Opener.
      </p>
      <button
        onClick={handleDispatch}
        className="mb-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
      >
        + Neue Dispo-Simulation starten
      </button>
      <ul className="text-sm space-y-1 text-slate-200">
        {logs.map((log, i) => (
          <li key={i}>• {log}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Page() {
  return (
    <main className="bg-gradient-to-br from-slate-900 to-slate-700 text-white">
      <FlybyVito />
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

      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {[{
          icon: <FaTaxi size={36} />, title: "Taxi & Mietwagen", text: "KI-gestützte Tourenplanung, weniger Leerfahrten, zufriedene Fahrgäste. Du bleibst Chef über die Straße – mit Uschi als Copilotin."
        }, {
          icon: <FaTruck size={36} />, title: "Kurier & Logistik", text: "Von Ersatzteilen bis Eilpost – wir planen deine Sprinter-Touren intelligent. Keine Leerrunden mehr, volle Kontrolle in Echtzeit."
        }, {
          icon: <FaPlaneDeparture size={36} />, title: "Flughafenshuttle", text: "Fixtermine, clevere Zuweisung, entspannte Fahrgäste. Dein Service hebt ab, bevor das Flugzeug startet."
        }].map(({ icon, title, text }, i) => (
          <motion.div
            key={i}
            className="bg-white/10 rounded-2xl shadow-md p-6 backdrop-blur"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <div className="text-white mb-4">{icon}</div>
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p className="text-slate-200 text-sm leading-relaxed">{text}</p>
          </motion.div>
        ))}
      </section>

      <section className="py-12 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-2xl font-semibold mb-4">🗺️ Dispatcher Live Map (Demo)</h2>
          <DispatcherMap />
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">🧪 Dispatcher Simulator</h2>
          <DispatcherSimulator />
        </div>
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
