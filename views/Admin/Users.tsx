
import React from 'react';
import { Users as UsersIcon, ShieldCheck, UserCheck, Phone, Mail } from 'lucide-react';

const AdminUsers: React.FC = () => {
  const users = [
    { name: 'Kishan Lal', role: 'FARMER', area: '12 Acres', status: 'ACTIVE' },
    { name: 'Rahul Sharma', role: 'OPERATOR', rating: '4.8', status: 'VERIFIED' },
    { name: 'Amit Singh', role: 'OPERATOR', rating: '4.5', status: 'VERIFIED' },
    { name: 'Gopal Dass', role: 'FARMER', area: '5 Acres', status: 'ACTIVE' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-black text-gray-900">User Directory</h2>

      <div className="flex gap-2">
         <button className="flex-1 bg-kisan-green text-white py-2 rounded-xl font-bold text-xs">All Users</button>
         <button className="flex-1 bg-gray-100 text-gray-500 py-2 rounded-xl font-bold text-xs">Farmers</button>
         <button className="flex-1 bg-gray-100 text-gray-500 py-2 rounded-xl font-bold text-xs">Operators</button>
      </div>

      <div className="space-y-3">
        {users.map((user, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center font-black text-gray-400">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-black text-gray-900">{user.name}</h4>
                  <p className="text-[10px] font-black text-kisan-green uppercase">{user.role}</p>
                </div>
              </div>
              <span className="bg-emerald-50 text-emerald-600 px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter">
                {user.status}
              </span>
            </div>
            
            <div className="flex gap-4 pt-3 border-t border-gray-50">
               <div className="flex items-center gap-1.5 text-gray-400">
                  <Phone size={14} />
                  <span className="text-[10px] font-bold">Contact</span>
               </div>
               <div className="flex items-center gap-1.5 text-gray-400">
                  <ShieldCheck size={14} />
                  <span className="text-[10px] font-bold">KYC Doc</span>
               </div>
               {user.role === 'OPERATOR' && (
                 <div className="flex items-center gap-1.5 text-amber-500">
                   <UserCheck size={14} />
                   <span className="text-[10px] font-bold">{user.rating} Rating</span>
                 </div>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;
