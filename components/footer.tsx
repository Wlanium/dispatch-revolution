import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm py-6 px-4 mt-16 border-t border-slate-700">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          &copy; 2025 claimmate develop – powered by XENOS-Cloud<br />
          tb & nk · Bgm-Tochtermann-Str. 14, 86637 Wertingen, GERMANY
        </div>
        <div className="flex gap-4 items-center">
          <Link href="/impressum" className="hover:underline">
            Impressum
          </Link>
          <Link href="/datenschutz" className="hover:underline">
            Datenschutz
          </Link>
          <a
            href="https://vercel.com/legal/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Cookie Consent (Vercel)
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X/Twitter"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 fill-current text-slate-400 hover:text-white"
              viewBox="0 0 24 24"
            >
              <path d="M22.46 6c-.77.35-1.6.59-2.46.69a4.26 4.26 0 001.88-2.34c-.83.5-1.74.86-2.7 1.05a4.24 4.24 0 00-7.2 3.87A12.03 12.03 0 013 4.87a4.24 4.24 0 001.31 5.66A4.2 4.2 0 012.8 9.6v.05a4.24 4.24 0 003.4 4.15 4.23 4.23 0 01-1.92.07 4.25 4.25 0 003.96 2.95A8.51 8.51 0 012 19.55a12 12 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.35-.02-.53A8.34 8.34 0 0024 6.5c-.9.4-1.87.67-2.88.77a4.21 4.21 0 001.84-2.32z" />
            </svg>
          </a>
          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 fill-current text-slate-400 hover:text-white"
              viewBox="0 0 24 24"
            >
              <path d="M22 12a10 10 0 10-11.5 9.87v-6.99H8v-2.88h2.5V9.57c0-2.46 1.47-3.83 3.72-3.83 1.08 0 2.21.19 2.21.19v2.43h-1.25c-1.23 0-1.61.76-1.61 1.54v1.85H17l-.4 2.88h-2.38v6.99A10 10 0 0022 12z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
