
import React from 'react';
import { useApp } from '../../context/AppContext';
import { PieChart, BarChart, Bar, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Users, ClipboardList, ShieldAlert, TrendingUp, IndianRupee, PieChart as PieChartIcon } from 'lucide-react';
import { BookingStatus } from '../../types';

const AdminDashboard: React.FC = () => {
  const { bookings } = useApp();

  // Service Utilization Data
  const serviceData = [
    { name: 'Pesticide', value: bookings.filter(b => b.serviceType.includes('Pesticide')).length + 12 },
    { name: 'Fertilizer', value: bookings.filter(b => b.serviceType.includes('Fertilizer')).length + 8 },
    { name: 'Survey', value: bookings.filter(b => b.serviceType.includes('Survey')).length + 5 },
  ];

  // Booking Status Distribution Data
  const statusData = [
    { name: 'Pending', value: bookings.filter(b => b.status === BookingStatus.PENDING).length + 5 },
    { name: 'Assigned', value: bookings.filter(b => b.status === BookingStatus.ASSIGNED || b.status === BookingStatus.ON_THE_WAY).length + 3 },
    { name: 'In Progress', value: bookings.filter(b => b.status === BookingStatus.IN_PROGRESS).length + 2 },
    { name: 'Completed', value: bookings.filter(b => b.status === BookingStatus.COMPLETED).length + 15 },
  ];

  const COLORS_CHART = ['#10b981', '#3b82f6', '#f59e0b'];
  const STATUS_COLORS = ['#94a3b8', '#3b82f6', '#f59e0b', '#10b981'];

  const stats = [
    { label: 'Total Farmers', value: '1,240', icon: <Users className="text-blue-500" />, change: '+12%' },
    { label: 'Active Drones', value: '45', icon: <ClipboardList className="text-emerald-500" />, change: '80% Util' },
    { label: 'Pending KYC', value: '7', icon: <ShieldAlert className="text-amber-500" />, change: 'Action req' },
    { label: 'Gross Revenue', value: '₹4.5L', icon: <IndianRupee className="text-purple-500" />, change: '+25%' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900">Management Hub</h2>
        <div className="text-[10px] font-black text-gray-400 bg-gray-100 px-2 py-1 rounded tracking-widest uppercase">Live Updates</div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <div className="p-2 bg-gray-50 rounded-xl">{s.icon}</div>
              <span className="text-[10px] font-black text-kisan-green">{s.change}</span>
            </div>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-wider">{s.label}</p>
            <p className="text-xl font-black text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Service Utilization Bar Chart */}
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
        <h3 className="font-black text-gray-900 mb-6 flex items-center gap-2 text-sm uppercase tracking-wider">
          <TrendingUp size={18} className="text-kisan-green" />
          Service Utilization
        </h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={serviceData}>
              <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} fontBold="bold" />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Booking Status Pie Chart */}
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
        <h3 className="font-black text-gray-900 mb-6 flex items-center gap-2 text-sm uppercase tracking-wider">
          <PieChartIcon size={18} className="text-blue-500" />
          Booking Status
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Legend 
                verticalAlign="bottom" 
                align="center" 
                iconType="circle"
                wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', paddingTop: '20px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity List */}
      <div className="bg-white rounded-[32px] p-6 border border-gray-100 shadow-sm">
        <h3 className="font-black text-gray-900 mb-4 text-sm uppercase tracking-wider">Live Bookings</h3>
        <div className="space-y-4">
          {bookings.length > 0 ? bookings.slice(0, 5).map(b => (
            <div key={b.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center font-black text-gray-400">
                  {b.farmerName.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-black text-gray-900">{b.farmerName}</p>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-tighter">{b.serviceType}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-gray-900">₹{b.totalPrice}</p>
                <p className={`text-[10px] font-black uppercase ${b.status === 'Completed' ? 'text-kisan-green' : 'text-amber-500'}`}>
                  {b.status}
                </p>
              </div>
            </div>
          )) : (
            <div className="py-10 text-center">
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest italic">No live bookings to display</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
