// src/components/layout/Navigation.tsx
import { Link, useLocation } from "react-router-dom";
import React from "react";

const Navigation: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const base =
    "relative inline-flex items-center px-4 py-2 rounded-xl transition-all duration-200 border border-transparent " +
    "text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 hover:bg-white/50 dark:hover:bg-slate-800/50";
  const active =
    "text-emerald-900 dark:text-emerald-300 border-emerald-500/40 " +
    "bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 shadow-sm";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 backdrop-blur bg-white/70 dark:bg-slate-900/60">
      {/* Soft ribbon accent */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_0%_0%,rgba(16,185,129,0.10),transparent),radial-gradient(60%_60%_at_100%_0%,rgba(6,182,212,0.10),transparent)]" />
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-4">
          {/* Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow ring-1 ring-emerald-500/30" />
            <div className="leading-tight">
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                FleetLink
              </h1>
              <p className="text-[13px] text-slate-600 dark:text-slate-400">
                Logistics Vehicle Booking System
              </p>
            </div>
          </div>

          {/* Glass dock nav */}
          <nav className="flex items-center gap-2 rounded-2xl px-2 py-2 border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/40 backdrop-blur-md shadow-sm">
            <Link to="/" className={`${base} ${isActive("/") ? active : ""}`}>
              <span className="relative z-10">Search &amp; Book</span>
              {isActive("/") && (
                <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-emerald-500/15 to-cyan-500/15" />
              )}
            </Link>
            <Link
              to="/add-vehicle"
              className={`${base} ${isActive("/add-vehicle") ? active : ""}`}
            >
              <span className="relative z-10">Add Vehicle</span>
              {isActive("/add-vehicle") && (
                <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-emerald-500/15 to-cyan-500/15" />
              )}
            </Link>

            <Link
              to="/my-bookings"
              className={`${base} ${isActive("/my-bookings") ? active : ""}`}
            >
              <span className="relative z-10">My Bookings</span>
              {isActive("/add-vehicle") && (
                <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-emerald-500/15 to-cyan-500/15" />
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
