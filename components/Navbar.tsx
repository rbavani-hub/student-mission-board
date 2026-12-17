"use client";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-xl">
            🎯
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">
              Mission Board
            </h1>

            <p className="text-xs text-slate-500">
              Student Productivity
            </p>
          </div>

        </div>


        {/* NAVIGATION */}

        <div className="hidden items-center gap-8 md:flex">

          <a
            href="#dashboard"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Dashboard
          </a>

          <a
            href="#missions"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Missions
          </a>

          <a
            href="#progress"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Progress
          </a>

        </div>


        {/* PROFILE */}

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
          S
        </div>

      </div>

    </nav>
  );
}