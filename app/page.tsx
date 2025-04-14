"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaTaxi, FaTruck, FaPlaneDeparture } from "react-icons/fa";

const Button = ({ children, href }: { children: React.ReactNode; href?: string }) => (
  <a
    href={href || "#"}
    className="inline-block px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition text-sm font-medium"
  >
    {children}
  </a>
);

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
        <p className="text-slate-700 max-w-xl mx-auto mb-8">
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
            className="w-full p-3 rounded border border-slate-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Deine E-Mail"
            required
            className="w-full p-3 rounded border border-slate-300"
          />
          <textarea
            name="message"
            rows={4}
            placeholder="Deine Nachricht oder Idee"
            className="w-full p-3 rounded border border-slate-300"
          ></textarea>
          <Button>Abschicken</Button>
        </form>
      </section>
    </main>
  );
}
