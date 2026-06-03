"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    {
      name: "Inicio",
      path: "/",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      ),
    },
    {
      name: "Reservas",
      path: "/reservations",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
        </svg>
      ),
    },
    {
      name: "Atención Humana",
      path: "/handoffs",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
        </svg>
      ),
      badge: true,
    },
    {
      name: "Servicios y Mesas",
      path: "/services",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-3.75 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      ),
    },
    {
      name: "Conocimiento IA",
      path: "/knowledge",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex bg-background text-foreground transition-premium">
      
      {/* 1. SIDEBAR (Escritorio) */}
      <aside className="hidden md:flex flex-col w-[var(--sidebar-width)] fixed inset-y-0 left-0 bg-card-bg/60 border-r border-card-border backdrop-blur-xl z-30">
        {/* Header del Sidebar */}
        <div className="h-20 flex items-center px-8 border-b border-card-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)]">
              <span className="font-bold text-white text-sm">WA</span>
            </div>
            <div>
              <span className="font-bold text-white tracking-tight">n8nAG</span>
              <span className="text-xs block text-zinc-500">Panel Admin</span>
            </div>
          </div>
        </div>

        {/* Navegación */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`group flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-premium ${
                  isActive
                    ? "bg-primary text-white shadow-[0_4px_20px_rgba(99,102,241,0.25)]"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`${isActive ? "text-white" : "text-zinc-500 group-hover:text-white transition-premium"}`}>
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </div>
                {item.badge && !isActive && (
                  <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer del Sidebar */}
        <div className="p-6 border-t border-card-border">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-card-border">
            <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <div className="text-xs">
              <span className="font-medium text-white block">Agente IA</span>
              <span className="text-zinc-500">Conectado a WhatsApp</span>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MOBILE HEADER & NAVIGATION */}
      <div className="md:hidden fixed top-0 inset-x-0 h-16 bg-card-bg/85 border-b border-card-border backdrop-blur-lg flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="font-bold text-white text-xs">WA</span>
          </div>
          <span className="font-bold text-white tracking-tight">n8nAG</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-xl bg-white/5 border border-card-border text-white hover:bg-white/10"
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-lg z-30 flex flex-col justify-between pt-20 pb-8 px-6">
          <nav className="space-y-4">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-lg font-medium transition-premium ${
                    isActive ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-card-border">
            <div className="w-2.5 h-2.5 rounded-full bg-accent-green animate-pulse" />
            <div className="text-sm">
              <span className="font-semibold text-white block">Agente IA</span>
              <span className="text-zinc-500">Conectado a WhatsApp</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN WORKSPACE CONTAINER */}
      <div className="flex-1 md:pl-[var(--sidebar-width)] flex flex-col pt-16 md:pt-0">
        
        {/* HEADER (Escritorio) */}
        <header className="hidden md:flex items-center justify-between h-20 px-12 border-b border-card-border bg-card-bg/20 backdrop-blur-md sticky top-0 z-20">
          <h1 className="text-xl font-bold text-white tracking-tight">
            {pathname === "/" && "Vista General"}
            {pathname === "/reservations" && "Reservaciones"}
            {pathname === "/handoffs" && "Atención Humana"}
            {pathname === "/services" && "Servicios y Mesas"}
            {pathname === "/knowledge" && "Base de Conocimiento de la IA"}
          </h1>

          <div className="flex items-center gap-6">
            {/* Business Selector (Mock Dropdown) */}
            <div className="flex items-center gap-2.5 bg-white/5 border border-card-border rounded-full px-4 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-xs font-semibold text-zinc-300">Restaurante Demo</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-xs block text-zinc-500">Administrador</span>
                <span className="text-sm font-semibold text-white">Diego Fuentes</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-zinc-800 border border-card-border flex items-center justify-center text-xs font-bold text-zinc-300">
                DF
              </div>
            </div>
          </div>
        </header>

        {/* CONTENIDO PRINCIPAL */}
        <main className="flex-1 px-6 py-8 md:px-12 md:py-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
