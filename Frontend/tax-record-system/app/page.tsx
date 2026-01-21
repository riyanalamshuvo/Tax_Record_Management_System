"use client";
import Link from 'next/link';
import { ShieldCheck, ArrowRight, FileText, Lock, Users, BarChart3, Briefcase } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <ShieldCheck size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-blue-600">TRMS</span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-slate-500">
          <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#about" className="hover:text-blue-600 transition-colors">About System</a>
          <a href="#support" className="hover:text-blue-600 transition-colors">Support</a>
        </div>
        <Link 
          href="/login" 
          className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-100"
        >
          Sign In
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">
              Official Tax Record Management
            </span>
            <h1 className="text-6xl md:text-7xl font-black leading-tight mb-6">
              Manage your <span className="text-blue-600">Taxes</span> with precision.
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-lg leading-relaxed">
              A secure, Oracle-powered platform for taxpayers to file returns and for officers to audit records seamlessly.
            </p>
            <div className="flex flex-col gap-4">
              <Link 
                href="/login" 
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all hover:-translate-y-1 shadow-xl shadow-blue-200"
              >
                Get Started <ArrowRight size={20} />
              </Link>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/register/taxpayer" 
                  className="flex items-center justify-center gap-2 bg-white border-2 border-slate-200 text-slate-700 px-6 py-4 rounded-2xl font-bold hover:border-blue-600 hover:text-blue-600 transition-all"
                >
                  <Users size={18} /> Register as Taxpayer
                </Link>
                <Link 
                  href="/register/officer" 
                  className="flex items-center justify-center gap-2 bg-white border-2 border-red-200 text-red-600 px-6 py-4 rounded-2xl font-bold hover:border-red-600 hover:bg-red-50 transition-all"
                >
                  <Briefcase size={18} /> Register as Officer
                </Link>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Abstract UI Decorative Element */}
            <div className="relative z-10 bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-2xl">
              <div className="space-y-4">
                <div className="h-4 w-1/2 bg-blue-200 rounded-full animate-pulse"></div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-20 bg-white rounded-2xl shadow-sm border border-slate-100"></div>
                  <div className="h-20 bg-white rounded-2xl shadow-sm border border-slate-100"></div>
                  <div className="h-20 bg-white rounded-2xl shadow-sm border border-slate-100"></div>
                </div>
                <div className="h-40 bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
                  <div className="flex justify-between items-center mb-4">
                     <div className="h-4 w-1/4 bg-slate-100 rounded"></div>
                     <div className="h-4 w-1/6 bg-blue-50 rounded"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-slate-50 rounded"></div>
                    <div className="h-2 w-full bg-slate-50 rounded"></div>
                    <div className="h-2 w-3/4 bg-slate-50 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
            {/* Background decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full mix-blend-multiply opacity-70 -z-0"></div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything you need</h2>
            <p className="text-slate-500">A unified system for citizens and administrative officers.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<FileText className="text-blue-600" />} 
              title="Easy Filing" 
              desc="Submit your tax returns in minutes with our guided step-by-step registration and filing process."
            />
            <FeatureCard 
              icon={<Lock className="text-indigo-600" />} 
              title="Secure Audits" 
              desc="Automated audit triggers and secure record management powered by a robust Oracle database."
            />
            <FeatureCard 
              icon={<BarChart3 className="text-green-600" />} 
              title="Real-time Stats" 
              desc="View your payment history, assessment years, and tax categories through a personalized dashboard."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 text-center text-slate-400 text-sm">
        <p>© 2026 TRMS - National Tax Record Management System. All rights reserved.</p>
        <p className="mt-2 uppercase tracking-widest text-[10px]">Security Tier: Oracle 10g Enterprise</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}