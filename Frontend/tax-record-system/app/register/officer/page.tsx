"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Briefcase, 
  User, 
  MapPin, 
  Lock, 
  Info,
  Loader2,
  CheckCircle
} from 'lucide-react';

export default function OfficerRegistration() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<{ employeeId: string } | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    rank: '',
    branch: '',
    street: '',
    city: '',
    zipCode: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/officers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          rank: formData.rank,
          branch: formData.branch,
          address: {
            street: formData.street,
            city: formData.city,
            zipCode: formData.zipCode
          },
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setSuccess({ employeeId: data.employeeId });
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-400";
  const labelClass = "block text-xs font-black text-slate-500 uppercase tracking-[0.15em] mb-2 ml-1";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 font-sans">
      <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl shadow-red-100/50 overflow-hidden border border-red-50">
        
        {/* Success Modal */}
        {success && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">Registration Successful!</h3>
              <p className="text-slate-500 mb-4">Your officer account has been created.</p>
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
                <p className="text-xs text-red-600 font-bold uppercase tracking-wider mb-1">Your Employee ID</p>
                <p className="text-3xl font-black text-red-600">{success.employeeId}</p>
              </div>
              <p className="text-sm text-slate-400 mb-6">Please save this ID. You will need it to login.</p>
              <button
                onClick={() => router.push('/login')}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all"
              >
                Go to Login
              </button>
            </div>
          </div>
        )}

        {/* Header Section */}
        <div className="bg-red-600 p-8 md:p-12 text-white flex justify-between items-center relative overflow-hidden">
          {/* Decorative background shape */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <div className="flex items-center gap-6 relative z-10">
            <Link 
              href="/" 
              className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition-all border border-white/20 group"
            >
              <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </Link>
            <div>
              <h1 className="text-3xl font-black flex items-center gap-3 uppercase tracking-tighter">
                <Briefcase size={32} /> Staff Onboarding
              </h1>
              <p className="text-red-100 text-sm font-medium opacity-90 mt-1">
                Authorized Personnel Registration Portal • TRMS Internal
              </p>
            </div>
          </div>
          <ShieldCheck size={60} className="opacity-20 hidden md:block" />
        </div>

        {/* Warning Banner */}
        <div className="bg-amber-50 border-b border-amber-100 px-10 py-4 flex items-center gap-3">
          <Info size={18} className="text-amber-600" />
          <p className="text-amber-800 text-xs font-bold uppercase tracking-wide">
            Note: All officer accounts require secondary approval from the Commissioner after registration.
          </p>
        </div>

        {error && (
          <div className="mx-8 mt-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-10">
          
          {/* Section 1: Official Identity */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600">
                <User size={18} />
              </div>
              <h3 className="font-black text-slate-800 uppercase tracking-tight">Identity & Rank</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>First Name *</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className={inputClass} placeholder="e.g. Karim" required />
              </div>
              <div>
                <label className={labelClass}>Last Name *</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className={inputClass} placeholder="e.g. Ahmed" required />
              </div>
              <div>
                <label className={labelClass}>Officer Rank *</label>
                <select name="rank" value={formData.rank} onChange={handleChange} className={inputClass} required>
                  <option value="">Select Rank</option>
                  <option value="Commissioner">Commissioner</option>
                  <option value="Assistant Commissioner">Assistant Commissioner</option>
                  <option value="Inspector">Inspector</option>
                  <option value="Senior Manager">Senior Manager</option>
                  <option value="Junior Officer">Junior Officer</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Assigned Branch *</label>
                <input type="text" name="branch" value={formData.branch} onChange={handleChange} className={inputClass} placeholder="e.g. Agrabad, Gulshan" required />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 2: Address Details */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600">
                <MapPin size={18} />
              </div>
              <h3 className="font-black text-slate-800 uppercase tracking-tight">Assigned Location</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <label className={labelClass}>Street / Road</label>
                <input type="text" name="street" value={formData.street} onChange={handleChange} className={inputClass} placeholder="e.g. 12/A Main St" />
              </div>
              <div>
                <label className={labelClass}>City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} className={inputClass} placeholder="e.g. Dhaka" />
              </div>
              <div>
                <label className={labelClass}>Zip Code</label>
                <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className={inputClass} placeholder="1212" />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 3: Security Credentials */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600">
                <Lock size={18} />
              </div>
              <h3 className="font-black text-slate-800 uppercase tracking-tight">Security Access</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
              <div>
                <label className={labelClass}>Employee Password *</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className={inputClass} placeholder="••••••••" required />
              </div>
              <div>
                <label className={labelClass}>Confirm Password *</label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className={inputClass} placeholder="••••••••" required />
              </div>
            </div>
          </div>

          {/* Form Action */}
          <div className="pt-6 border-t border-slate-100">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-red-200 transition-all hover:-translate-y-1 active:scale-[0.98] uppercase tracking-widest text-sm disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Initializing...
                </>
              ) : (
                'Initialize Officer Account'
              )}
            </button>
            
            <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
              <p className="text-slate-400 text-xs font-medium max-w-sm text-left leading-relaxed">
                By initializing this account, you agree to the <span className="text-red-600 underline">Administrative Code of Conduct</span> and acknowledge that all actions are recorded in the Audit Logs.
              </p>
              <Link href="/login" className="text-slate-600 hover:text-red-600 font-bold text-sm transition-colors">
                Already have an ID? Sign In
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}