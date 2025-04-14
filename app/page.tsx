"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

import { FaTaxi, FaTruck, FaPlaneDeparture } from "react-icons/fa";



export default function Page() {
  return (
    <main className="bg-gradient-to-br from-slate-50 to-slate-200 text-slate-900">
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
          className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Für Taxiunternehmen, Kuriere und Flughafentransporte – smarter, schneller, effizienter.
        </motion.p>
        <Button size="lg">Jetzt Pilotpartner werden</Button>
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
            className="bg-white rounded-2xl shadow-md p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <div className="text-primary mb-4">{icon}</div>
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p className="text-slate-600 text-sm leading-relaxed">{text}</p>
          </motion.div>
        ))}
      </section>

      <section className="text-center py-20 px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Bereit für die Zukunft der Disposition?
        </motion.h2>
        <p className="text-slate-700 max-w-xl mx-auto mb-8">
          Ob Taxi, Kurier oder Shuttle – mit Uschi AI planst du intelligenter, reagierst schneller und holst das Maximum aus deiner Flotte.
        </p>
        <Button size="lg">Demo anfragen</Button>
      </section>
    </main>
  );
}
