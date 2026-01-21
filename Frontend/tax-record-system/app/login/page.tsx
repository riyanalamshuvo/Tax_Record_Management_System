"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, User, Briefcase, Lock, ArrowRight, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'taxpayer' | 'officer'>('taxpayer');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = role === 'taxpayer' 
        ? 'http://localhost:5000/api/taxpayers/login'
        : 'http://localhost:5000/api/officers/login';

      const body = role === 'taxpayer'
        ? { tin: identifier, password }
        : { employeeId: identifier, password };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('role', data.role);

      // Redirect based on role
      if (role === 'taxpayer') {
        router.push('/dashboard/taxpayer');
      } else {
        // Check if officer is a manager/commissioner
        const isManager = ['Commissioner', 'Senior Manager'].includes(data.user.rank);
        router.push(isManager ? '/dashboard/manager' : '/dashboard/officer');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans">
      <div className="flex w-full max-w-5xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden min-h-[650px] border border-slate-100">
        
        {/* Left Side: Branding & Dynamic Theme */}
        <div className={`hidden md:flex w-1/2 p-16 text-white flex-col items-center justify-center transition-all duration-700 ease-in-out relative overflow-hidden ${
          role === 'taxpayer' ? 'bg-blue-600' : 'bg-indigo-700'
        }`}>
          {/* Background Decorative Element */}
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>

          <div className="z-10 flex flex-col items-center text-center">
            <div className="bg-white/20 p-6 rounded-3xl mb-8 shadow-xl backdrop-blur-md border border-white/30">
              <ShieldCheck size={60} strokeWidth={1.5} />
            </div>
            <h1 className="text-5xl font-black tracking-tighter mb-4">TRMS</h1>
            <p className="text-blue-100 text-lg max-w-xs leading-relaxed opacity-90">
              {role === 'taxpayer' 
                ? "Access your tax records, file returns, and manage payments securely." 
                : "Official administrative portal for record verification and auditing."}
            </p>
            
            <div className="mt-16 pt-8 border-t border-white/20 w-full">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-50">
                System Status: Operational
              </p>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-50 mt-1">
                Powered by Oracle 10g
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Welcome Back</h2>
            <p className="text-slate-400 mt-2 font-medium">Please enter your credentials to continue</p>
          </div>

          {/* Role Switcher Toggle */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-10 border border-slate-200/50">
            <button 
              onClick={() => { setRole('taxpayer'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                role === 'taxpayer' 
                  ? 'bg-white text-blue-600 shadow-lg shadow-blue-100' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
              }`}
            >
              <User size={18} /> Taxpayer
            </button>
            <button 
              onClick={() => { setRole('officer'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                role === 'officer' 
                  ? 'bg-white text-indigo-700 shadow-lg shadow-indigo-100' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
              }`}
            >
              <Briefcase size={18} /> Tax Officer
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
                {role === 'taxpayer' ? 'Taxpayer Identification Number (TIN)' : 'Officer Employee ID'}
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <User size={20} />
                </div>
                <input 
                  type="text" 
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={role === 'taxpayer' ? "e.g. 5000" : "e.g. 1001"} 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
                <a href="#" className="text-xs font-bold text-blue-600 hover:underline">Forgot?</a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-2xl font-black text-white shadow-xl transform active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed ${
                role === 'taxpayer' 
                  ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-200' 
                  : 'bg-indigo-700 hover:bg-indigo-800 shadow-indigo-200'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  SIGNING IN...
                </>
              ) : (
                <>
                  SIGN INTO PORTAL
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Footer Links based on Role */}
          <div className="mt-10 text-center">
            {role === 'taxpayer' ? (
              <p className="text-sm text-slate-500 font-medium">
                Not registered yet?{' '}
                <Link href="/register/taxpayer" className="text-blue-600 font-bold hover:underline">
                  Create a Taxpayer Account
                </Link>
              </p>
            ) : (
              <p className="text-sm text-slate-500 font-medium">
                Need an officer account?{' '}
                <Link href="/register/officer" className="text-indigo-600 font-bold hover:underline">
                  Register as Officer
                </Link>
              </p>
            )}
            
            <Link href="/" className="inline-block mt-6 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-tighter">
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}