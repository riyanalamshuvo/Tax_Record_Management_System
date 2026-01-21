"use client";
import React from 'react';
import Link from 'next/link';
import { ShieldCheck, LogOut, Home } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  portalName: string;
  colorClass?: string;
}

export default function DashboardLayout({ children, portalName, colorClass = "text-blue-600" }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation Header */}
      <nav className="bg-white border-b border-slate-100 px-8 py-5 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className={`bg-blue-600 p-2 rounded-lg text-white`}>
                <ShieldCheck size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter text-blue-600">TRMS</span>
            </Link>
            <span className="text-slate-300 font-bold">|</span>
            <span className={`text-lg font-bold ${colorClass}`}>{portalName}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium"
            >
              <Home size={18} /> Home
            </Link>
            <button className="flex items-center gap-2 bg-red-50 text-red-600 px-6 py-2.5 rounded-full font-bold hover:bg-red-100 transition-all">
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-100 text-center text-slate-400 text-sm mt-20">
        <p>© 2026 TRMS - National Tax Record Management System. All rights reserved.</p>
        <p className="mt-2 uppercase tracking-widest text-[10px]">Security Tier: Oracle 10g Enterprise</p>
      </footer>
    </div>
  );
}
