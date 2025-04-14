import { Button } from "@/components/ui/button"; // falls du deinen nutzt
import Link from "next/link";

export default function Datenschutz() {
    return (
      <main className="max-w-2xl mx-auto py-20 px-6 text-slate-100">
        <h1 className="text-3xl font-bold mb-4">Datenschutzerklärung</h1>
        <p className="mb-4">
          Diese Website erhebt und verarbeitet keine personenbezogenen Daten. Alle
          eingegebenen Inhalte im Kontaktformular werden freiwillig übermittelt
          und ausschließlich zur Kontaktaufnahme verwendet.
        </p>
        <p className="mb-4">
          Für Hosting, Infrastruktur und CDN ist Vercel verantwortlich. Die
          entsprechenden Datenschutzrichtlinien findest du hier:
          <br />
          <a
            href="https://vercel.com/legal/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            https://vercel.com/legal/privacy
          </a>
        </p>
        <p className="text-sm text-slate-400 mt-6">
          Stand: April 2025. Bei Änderungen dieser Erklärung wird diese Seite
          aktualisiert.
        </p>
        <div className="text-center mt-10">
  <Link
    href="/"
    className="inline-block px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition text-sm font-medium"
  >
    Zurück zur Startseite
  </Link>
</div>
      </main>
    );






  }
  