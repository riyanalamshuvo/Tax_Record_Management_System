"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { Users, Ticket, CheckCircle, Clock, LogOut, Briefcase, MapPin } from 'lucide-react';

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

export default function JuniorDashboard() {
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const activities = [
    { text: "New ticket #303 from TIN 5003", time: "1 hour ago", type: "ticket" },
    { text: "Ticket #300 resolved for TIN 5000", time: "3 hours ago", type: "resolve" },
    { text: "New taxpayer registered: TIN 5004", time: "1 day ago", type: "user" },
  ];

  return (
    <DashboardLayout portalName="Officer Portal" colorClass="text-indigo-600">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">{user.firstName} {user.lastName}</h1>
          <p className="text-slate-400 font-medium uppercase tracking-widest text-xs mt-1">
            Employee ID: {user.employeeId} | Rank: {user.rank} | Branch: {user.branch}
          </p>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-red-100 transition-all"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Officer Profile Card */}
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-white">
        <div className="bg-indigo-600 p-8 rounded-[2rem] shadow-xl shadow-indigo-100 flex items-center gap-6">
          <Users size={40} className="opacity-40" />
          <div><p className="text-indigo-100 text-xs font-bold uppercase tracking-widest">Total Taxpayers</p><p className="text-4xl font-black">5</p></div>
        </div>
        <div className="bg-orange-500 p-8 rounded-[2rem] shadow-xl shadow-orange-100 flex items-center gap-6">
          <Ticket size={40} className="opacity-40" />
          <div><p className="text-orange-50 text-xs font-bold uppercase tracking-widest">Open Tickets</p><p className="text-4xl font-black">3</p></div>
        </div>
        <div className="bg-emerald-500 p-8 rounded-[2rem] shadow-xl shadow-emerald-100 flex items-center gap-6">
          <CheckCircle size={40} className="opacity-40" />
          <div><p className="text-emerald-50 text-xs font-bold uppercase tracking-widest">Resolved Today</p><p className="text-4xl font-black">2</p></div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-10">
        <h3 className="font-black text-slate-800 text-xl mb-8 uppercase tracking-tight flex items-center gap-3">
          <Clock className="text-indigo-600" /> Recent Activity
        </h3>
        <div className="space-y-8">
          {activities.map((item, i) => (
            <div key={i} className="flex items-center gap-6 group cursor-default">
              <div className={`w-3 h-3 rounded-full ${item.type === 'resolve' ? 'bg-emerald-500' : 'bg-indigo-500'} group-hover:scale-150 transition-transform`} />
              <div className="flex-1 border-b border-slate-50 pb-4">
                <p className="text-slate-700 font-bold">{item.text}</p>
                <p className="text-xs text-slate-400 font-medium mt-1">{item.time}</p>
              </div>
            </div>
          ))}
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