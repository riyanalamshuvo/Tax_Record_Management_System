"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { CreditCard, Calendar, User, FilePlus, Receipt, MapPin, Phone, LogOut } from 'lucide-react';

interface UserData {
  tin: string;
  username: string;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: string;
  address: {
    houseNo: string;
    street: string;
    city: string;
    zipCode: string;
  };
  taxZone: string;
  phones: {
    primary: string;
    secondary: string;
    emergency: string;
  };
  createdAt: string;
}

export default function TaxpayerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const role = localStorage.getItem('role');
    
    if (!userData || role !== 'taxpayer') {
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <DashboardLayout portalName="Taxpayer Portal" colorClass="text-blue-600">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Welcome, {user.firstName} {user.lastName}</h1>
          <p className="text-slate-400 font-medium">TIN: {user.tin} | Zone: {user.taxZone}</p>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-red-100 transition-all"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <StatCard 
          icon={<User size={24} />} 
          label="Personal Information" 
          value={`${user.firstName} ${user.lastName}`} 
          sub={`Gender: ${user.gender} | DOB: ${user.dateOfBirth}`}
          color="blue"
        />
        <StatCard 
          icon={<MapPin size={24} />} 
          label="Address" 
          value={`${user.address.houseNo}, ${user.address.street}`} 
          sub={`${user.address.city} - ${user.address.zipCode}`}
          color="orange"
        />
        <StatCard 
          icon={<Phone size={24} />} 
          label="Contact" 
          value={user.phones.primary} 
          sub={user.phones.secondary ? `Alt: ${user.phones.secondary}` : 'No secondary phone'}
          color="green"
        />
      </div>

      {/* User Details Card */}
      <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 mb-10">
        <h3 className="font-black text-slate-800 text-xl mb-8 uppercase tracking-tight">Your Profile Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <InfoRow label="TIN" value={user.tin} />
          <InfoRow label="Username" value={user.username} />
          <InfoRow label="Full Name" value={`${user.firstName} ${user.lastName}`} />
          <InfoRow label="Gender" value={user.gender} />
          <InfoRow label="Date of Birth" value={user.dateOfBirth} />
          <InfoRow label="Tax Zone" value={user.taxZone} />
          <InfoRow label="Address" value={`${user.address.houseNo}, ${user.address.street}, ${user.address.city} - ${user.address.zipCode}`} />
          <InfoRow label="Primary Phone" value={user.phones.primary} />
          <InfoRow label="Account Created" value={new Date(user.createdAt).toLocaleDateString()} />
        </div>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
        <h3 className="font-black text-slate-800 text-xl mb-8 uppercase tracking-tight">Quick Actions</h3>
        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
            <FilePlus size={20} /> File New Return
          </button>
          <button className="flex items-center gap-3 bg-white border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-all">
            <Receipt size={20} /> Make a Payment
          </button>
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

function StatCard({ icon, label, value, sub, color }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600"
  };
  return (
    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-50 flex items-center gap-6">
      <div className={`p-4 rounded-2xl ${colors[color]}`}>{icon}</div>
      <div>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
        <p className="font-black text-xl text-slate-800">{value}</p>
        <p className="text-xs font-medium text-slate-400 mt-1">{sub}</p>
      </div>
    </div>
  );
}