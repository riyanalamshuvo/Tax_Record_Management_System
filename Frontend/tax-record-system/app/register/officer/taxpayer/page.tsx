"use client";
import React from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  UserPlus, 
  MapPin, 
  Phone, 
  Lock, 
  Calendar,
  UserCircle
} from 'lucide-react';

export default function TaxpayerRegistration() {
  const inputClass = "w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-400 shadow-sm";
  const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-blue-50">
        
        {/* Header Section */}
        <div className="bg-blue-600 p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <Link 
                href="/" 
                className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition-all border border-white/20 group"
              >
                <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </Link>
              <div>
                <h1 className="text-3xl font-black flex items-center gap-3 tracking-tight">
                  <UserPlus size={32} /> Taxpayer Registration
                </h1>
                <p className="text-blue-100 text-sm font-medium opacity-90 mt-1 uppercase tracking-widest">
                  National Tax Record Management System
                </p>
              </div>
            </div>
            <div className="bg-blue-700/50 px-6 py-3 rounded-2xl border border-white/10 backdrop-blur-sm">
              <p className="text-xs font-bold opacity-80 uppercase tracking-tighter">System Note:</p>
              <p className="text-sm font-bold">TIN will be auto-generated upon success.</p>
            </div>
          </div>
        </div>

        <form className="p-8 md:p-12 space-y-12">
          
          {/* Section 1: Personal Profile */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <UserCircle className="text-blue-600" size={24} />
              <h3 className="font-black text-slate-800 uppercase tracking-tight text-lg">Personal Profile</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className={labelClass}>First Name *</label>
                <input type="text" className={inputClass} placeholder="e.g. Abul" required />
              </div>
              <div>
                <label className={labelClass}>Last Name *</label>
                <input type="text" className={inputClass} placeholder="e.g. Kalam" required />
              </div>
              <div>
                <label className={labelClass}>Gender *</label>
                <select className={inputClass} required>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Date of Birth *</label>
                <div className="relative">
                  <input type="date" className={inputClass} required />
                </div>
              </div>
              <div>
                <label className={labelClass}>Username *</label>
                <input type="text" className={inputClass} placeholder="Choose a username" required />
              </div>
              <div>
                <label className={labelClass}>Password *</label>
                <input type="password" className={inputClass} placeholder="••••••••" required />
              </div>
            </div>
          </div>

          {/* Section 2: Address & Tax Zone */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <MapPin className="text-blue-600" size={24} />
              <h3 className="font-black text-slate-800 uppercase tracking-tight text-lg">Address & Jurisdiction</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className={labelClass}>House No *</label>
                <input type="text" className={inputClass} placeholder="e.g. 12" required />
              </div>
              <div className="md:col-span-1">
                <label className={labelClass}>Street *</label>
                <input type="text" className={inputClass} placeholder="e.g. Main Road" required />
              </div>
              <div>
                <label className={labelClass}>City *</label>
                <input type="text" className={inputClass} placeholder="e.g. Dhaka" required />
              </div>
              <div>
                <label className={labelClass}>Zip Code *</label>
                <input type="text" className={inputClass} placeholder="e.g. 1212" required />
              </div>
              <div className="md:col-span-4">
                <label className={labelClass}>Tax Zone *</label>
                <select className={inputClass} required>
                  <option value="">Select your jurisdiction</option>
                  <option>Dhaka North - Dhaka</option>
                  <option>Dhaka South - Dhaka</option>
                  <option>Chittagong Central</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Contact Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <Phone className="text-blue-600" size={24} />
              <h3 className="font-black text-slate-800 uppercase tracking-tight text-lg">Contact Details</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className={labelClass}>Primary Phone *</label>
                <input type="tel" className={inputClass} placeholder="01XXXXXXXXX" required />
              </div>
              <div>
                <label className={labelClass}>Secondary Phone (Optional)</label>
                <input type="tel" className={inputClass} placeholder="01XXXXXXXXX" />
              </div>
              <div>
                <label className={labelClass}>Emergency Contact</label>
                <input type="tel" className={inputClass} placeholder="01XXXXXXXXX" />
              </div>
            </div>
          </div>

          {/* Submit Section */}
          <div className="pt-10 border-t border-slate-100">
            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 active:scale-[0.98] uppercase tracking-[0.2em] text-sm"
            >
              Register Account & Generate TIN
            </button>
            <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-2 text-sm">
              <span className="text-slate-400">Already have a TIN?</span>
              <Link href="/login" className="text-blue-600 font-bold hover:underline underline-offset-4">
                Return to Login Portal
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}