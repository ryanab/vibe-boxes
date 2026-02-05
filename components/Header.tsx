"use client";

export function Header() {
  return (
    <header className="text-center py-8 animate-fadeIn">
      {/* Trophy icon with glow */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <svg
            className="w-16 h-16 text-amber-400"
            fill="currentColor"
            viewBox="0 0 24 24"
            style={{ filter: "drop-shadow(0 0 20px rgba(251, 191, 36, 0.5))" }}
          >
            <path d="M12 2C13.1 2 14 2.9 14 4V6H16C16 4.9 16.9 4 18 4H20V8C20 9.1 19.1 10 18 10H16V12C16 14.21 14.21 16 12 16C9.79 16 8 14.21 8 12V10H6C4.9 10 4 9.1 4 8V4H6C7.1 4 8 4.9 8 6V6H10V4C10 2.9 10.9 2 12 2Z" />
            <path d="M12 16V18H14V20H10V18H12V16Z" opacity="0.8" />
            <path d="M8 20H16V22H8V20Z" />
          </svg>
          {/* Subtle animated glow ring */}
          <div className="absolute inset-0 -m-2 rounded-full bg-amber-400/20 blur-xl animate-pulse" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-2 tracking-tight text-glow">
        Super Bowl Squares
      </h1>

      {/* Tagline */}
      <p className="text-slate-400 text-lg">
        The ultimate game day pool manager
      </p>

      {/* Decorative line */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-500/50" />
        <div className="w-2 h-2 rounded-full bg-amber-500" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-500/50" />
      </div>

      {/* Tip Jar */}
      <div className="mt-6 px-4 py-3 bg-gradient-to-r from-slate-800/80 to-slate-800/40 border border-slate-700/50 rounded-xl max-w-md mx-auto">
        <p className="text-slate-400 text-sm mb-2">
          Did this tool save you time? Help keep us <span className="text-emerald-400 font-medium">ad-free</span>
        </p>
        <a
          href="https://paypal.me/byrneboxes"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 rounded-lg text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/25"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          Buy us a coffee
        </a>
      </div>
    </header>
  );
}
