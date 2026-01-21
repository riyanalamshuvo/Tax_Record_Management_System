"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { Users, FileText, AlertTriangle, TrendingUp, ShieldCheck, LogOut } from 'lucide-react';

interface OfficerData {
  employeeId: string;
  firstName: string;
  lastName: string;
  rank: string;
  branch: string;
  address: {
    street: string;
    city: string;
    zipCode: string;
  };
  status: string;
  createdAt: string;
}

export default function SeniorDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<OfficerData | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const role = localStorage.getItem('role');
    
    if (!userData || role !== 'officer') {
      router.push('/login');
      return;
    }
    
    setUser(JSON.parse(userData));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    router.push('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  const metrics = [
    { label: "Junior Officers", val: "4", icon: <Users />, color: "text-red-600", bg: "bg-red-50" },
    { label: "Total Taxpayers", val: "5", icon: <FileText />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Pending Audits", val: "3", icon: <AlertTriangle />, color: "text-orange-600", bg: "bg-orange-50" },
    { label: "Total Revenue", val: "41,000 BDT", icon: <TrendingUp />, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <DashboardLayout portalName="Senior Manager Portal" colorClass="text-red-600">
      <div className="mb-10 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">{user.firstName} {user.lastName}</h1>
          <p className="text-slate-400 font-medium uppercase tracking-widest text-xs mt-1">
            Employee ID: {user.employeeId} | Rank: {user.rank} | Branch: {user.branch}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-red-50 text-red-700 px-6 py-3 rounded-2xl text-xs font-black flex items-center gap-2 border border-red-100">
            <ShieldCheck size={16} /> ADMINISTRATOR ACCESS
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition-all"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Manager Profile Card */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 mb-10">
        <h3 className="font-black text-slate-800 text-xl mb-6 uppercase tracking-tight">Your Profile</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <InfoRow label="Employee ID" value={user.employeeId} />
          <InfoRow label="Full Name" value={`${user.firstName} ${user.lastName}`} />
          <InfoRow label="Rank" value={user.rank} />
          <InfoRow label="Branch" value={user.branch} />
          <InfoRow label="Address" value={user.address?.street ? `${user.address.street}, ${user.address.city}` : 'Not provided'} />
          <InfoRow label="Status" value={user.status === 'pending_approval' ? 'Pending Approval' : 'Active'} />
          <InfoRow label="Account Created" value={new Date(user.createdAt).toLocaleDateString()} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-50 flex flex-col items-center text-center gap-4 hover:shadow-lg transition-all cursor-default">
            <div className={`p-5 ${m.bg} ${m.color} rounded-full`}>{m.icon}</div>
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{m.label}</p>
              <p className="font-black text-2xl text-slate-800 tracking-tight">{m.val}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-red-600 to-red-700 p-8 rounded-[2.5rem] text-white shadow-xl shadow-red-100">
        <div className="flex items-center gap-4 mb-4">
          <ShieldCheck size={28} className="text-red-200" />
          <h3 className="font-black text-xl uppercase tracking-tight">System Permissions</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-8 opacity-90 text-sm font-medium">
          <ul className="space-y-2">
            <li className="flex gap-2"><span>•</span> FULL ACCESS: Taxpayer & Return Records</li>
            <li className="flex gap-2"><span>•</span> FULL ACCESS: Payment & Audit Logs</li>
          </ul>
          <ul className="space-y-2">
            <li className="flex gap-2"><span>•</span> CRUD OPERATIONS: Officer Management</li>
            <li className="flex gap-2"><span>•</span> SYSTEM OVERRIDE: Support Ticket Escalation</li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-50 p-4 rounded-xl">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <p className="font-bold text-slate-700">{value}</p>
    </div>
  );
}