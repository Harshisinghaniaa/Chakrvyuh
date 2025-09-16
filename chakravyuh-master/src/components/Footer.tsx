import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t" style={{ backgroundColor: "#0D1117", borderColor: "#334155" }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <h4 className="font-semibold">Trinetra</h4>
          <p className="mt-2 text-sm" style={{ color: "#94A3B8" }}>
            AI + Quantum-secured alerts to detect and contain fraud across payment rails.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Explore</h4>
          <ul className="mt-2 space-y-2 text-sm" style={{ color: "#94A3B8" }}>
            <li><Link className="hover:text-white" href="/">Home</Link></li>
            <li><Link className="hover:text-white" href="/dashboard">Dashboard</Link></li>
            <li><Link className="hover:text-white" href="#features">Features</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Resources</h4>
          <ul className="mt-2 space-y-2 text-sm" style={{ color: "#94A3B8" }}>
            <li><Link className="hover:text-white" href="https://github.com/akshad-exe/chakravyuh.ai" target="_blank" rel="noreferrer">GitHub</Link></li>
            <li><Link className="hover:text-white" href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</Link></li>
            <li><Link className="hover:text-white" href="mailto:contact@example.com">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t" style={{ borderColor: "#334155" }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm sm:flex-row" style={{ color: "#94A3B8" }}>
          <p>© {new Date().getFullYear()} Trinetra</p>
          <div className="flex items-center gap-4">
            <Link className="hover:text-white" href="https://github.com/akshad-exe/chakravyuh.ai" target="_blank" rel="noreferrer">GitHub</Link>
            <Link className="hover:text-white" href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</Link>
            <Link className="hover:text-white" href="mailto:contact@example.com">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
} 