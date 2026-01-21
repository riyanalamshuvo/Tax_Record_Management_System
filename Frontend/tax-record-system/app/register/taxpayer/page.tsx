"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  UserPlus, 
  MapPin, 
  Phone, 
  Lock, 
  Calendar,
  UserCircle,
  Loader2,
  CheckCircle
} from 'lucide-react';

export default function TaxpayerRegistration() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<{ tin: string } | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    dateOfBirth: '',
    username: '',
    password: '',
    houseNo: '',
    street: '',
    city: '',
    zipCode: '',
    taxZone: '',
    primaryPhone: '',
    secondaryPhone: '',
    emergencyContact: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/taxpayers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          gender: formData.gender,
          dateOfBirth: formData.dateOfBirth,
          address: {
            houseNo: formData.houseNo,
            street: formData.street,
            city: formData.city,
            zipCode: formData.zipCode
          },
          taxZone: formData.taxZone,
          phones: {
            primary: formData.primaryPhone,
            secondary: formData.secondaryPhone,
            emergency: formData.emergencyContact
          }
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setSuccess({ tin: data.tin });
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-400 shadow-sm";
  const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-blue-50">
        
        {/* Success Modal */}
        {success && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">Registration Successful!</h3>
              <p className="text-slate-500 mb-4">Your account has been created successfully.</p>
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
                <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">Your TIN Number</p>
                <p className="text-3xl font-black text-blue-600">{success.tin}</p>
              </div>
              <p className="text-sm text-slate-400 mb-6">Please save this TIN. You will need it to login.</p>
              <button
                onClick={() => router.push('/login')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all"
              >
                Go to Login
              </button>
            </div>
          </div>
        )}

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

        {error && (
          <div className="mx-8 mt-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-12">
          
          {/* Section 1: Personal Profile */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <UserCircle className="text-blue-600" size={24} />
              <h3 className="font-black text-slate-800 uppercase tracking-tight text-lg">Personal Profile</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className={labelClass}>First Name *</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className={inputClass} placeholder="e.g. Abul" required />
              </div>
              <div>
                <label className={labelClass}>Last Name *</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className={inputClass} placeholder="e.g. Kalam" required />
              </div>
              <div>
                <label className={labelClass}>Gender *</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className={inputClass} required>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Date of Birth *</label>
                <div className="relative">
                  <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className={inputClass} required />
                </div>
              </div>
              <div>
                <label className={labelClass}>Username *</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} className={inputClass} placeholder="Choose a username" required />
              </div>
              <div>
                <label className={labelClass}>Password *</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className={inputClass} placeholder="••••••••" required />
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
                <input type="text" name="houseNo" value={formData.houseNo} onChange={handleChange} className={inputClass} placeholder="e.g. 12" required />
              </div>
              <div className="md:col-span-1">
                <label className={labelClass}>Street *</label>
                <input type="text" name="street" value={formData.street} onChange={handleChange} className={inputClass} placeholder="e.g. Main Road" required />
              </div>
              <div>
                <label className={labelClass}>City *</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} className={inputClass} placeholder="e.g. Dhaka" required />
              </div>
              <div>
                <label className={labelClass}>Zip Code *</label>
                <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className={inputClass} placeholder="e.g. 1212" required />
              </div>
              <div className="md:col-span-4">
                <label className={labelClass}>Tax Zone *</label>
                <select name="taxZone" value={formData.taxZone} onChange={handleChange} className={inputClass} required>
                  <option value="">Select your jurisdiction</option>
                  <option value="Dhaka North - Dhaka">Dhaka North - Dhaka</option>
                  <option value="Dhaka South - Dhaka">Dhaka South - Dhaka</option>
                  <option value="Chittagong Central">Chittagong Central</option>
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
                <input type="tel" name="primaryPhone" value={formData.primaryPhone} onChange={handleChange} className={inputClass} placeholder="01XXXXXXXXX" required />
              </div>
              <div>
                <label className={labelClass}>Secondary Phone (Optional)</label>
                <input type="tel" name="secondaryPhone" value={formData.secondaryPhone} onChange={handleChange} className={inputClass} placeholder="01XXXXXXXXX" />
              </div>
              <div>
                <label className={labelClass}>Emergency Contact</label>
                <input type="tel" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} className={inputClass} placeholder="01XXXXXXXXX" />
              </div>
            </div>
          </div>

          {/* Submit Section */}
          <div className="pt-10 border-t border-slate-100">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 active:scale-[0.98] uppercase tracking-[0.2em] text-sm disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Registering...
                </>
              ) : (
                'Register Account & Generate TIN'
              )}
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
