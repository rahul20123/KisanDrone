
import React from 'react';
import { useApp } from '../../context/AppContext';
import { User, Phone, MapPin, Globe, LogOut, ShieldCheck, ChevronRight } from 'lucide-react';

const FarmerProfile: React.FC = () => {
  const { user, language, setLanguage, logout } = useApp();

  const menuItems = [
    { icon: <MapPin size={20} />, label: language === 'hi' ? 'मेरे खेत' : 'My Farms' },
    { icon: <ShieldCheck size={20} />, label: language === 'hi' ? 'सत्यापन' : 'Verification' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col items-center py-6">
        <div className="w-24 h-24 bg-kisan-green rounded-[32px] flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-emerald-100 mb-4">
          {user?.name.charAt(0)}
        </div>
        <h2 className="text-2xl font-black text-gray-900">{user?.name}</h2>
        <p className="text-sm text-gray-400 font-bold tracking-widest">+91 {user?.phone}</p>
      </div>

      <div className="bg-white rounded-[32px] border-2 border-gray-50 overflow-hidden">
        {menuItems.map((item, i) => (
          <button key={i} className="w-full flex items-center justify-between p-5 hover:bg-gray-50 border-b border-gray-50 last:border-0 transition">
            <div className="flex items-center gap-4">
              <div className="text-kisan-green">{item.icon}</div>
              <span className="font-bold text-gray-800">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[32px] border-2 border-gray-50 p-5 space-y-4">
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Settings / सेटिंग्स</h3>
        
        <button 
          onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <Globe size={18} className="text-blue-500" />
            <span className="font-bold text-sm">{language === 'hi' ? 'भाषा बदलें' : 'Change Language'}</span>
          </div>
          <span className="bg-white px-3 py-1 rounded-lg text-xs font-black text-kisan-green shadow-sm">
            {language === 'en' ? 'ENGLISH' : 'हिन्दी'}
          </span>
        </button>

        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 p-3 text-red-500 font-black text-sm uppercase justify-center mt-4"
        >
          <LogOut size={18} /> {language === 'hi' ? 'लॉग आउट' : 'Logout'}
        </button>
      </div>

      <p className="text-center text-[10px] text-gray-300 font-bold uppercase tracking-[0.2em]">KisanDrone v1.0.4</p>
    </div>
  );
};

export default FarmerProfile;
