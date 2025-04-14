import Link from "next/link";

// /app/impressum.tsx
export default function Impressum() {
    return (
      <main className="max-w-2xl mx-auto py-20 px-6 text-slate-100">
        <h1 className="text-3xl font-bold mb-4">Impressum</h1>
        <p className="mb-2">Angaben gemäß § 5 TMG:</p>
        <p className="mb-4">
          claimmate develop<br />
          Bgm-Tochtermann-Str. 14<br />
          86637 Wertingen<br />
          Germany
        </p>
        <p className="mb-2">Vertreten durch: Thomas Bartelt & N. K.</p>
        <p className="mb-4">E-Mail: info@claimmate.dev (oder Projektadresse)</p>
        <p className="text-sm text-slate-400 mt-6">
          Hosting durch Vercel – <a
            href="https://vercel.com/legal/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >Datenschutz bei Vercel</a>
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
  
  