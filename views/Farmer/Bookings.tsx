
import React from 'react';
import { useApp } from '../../context/AppContext';
import { BookingStatus } from '../../types';
import { Calendar, MapPin, ChevronRight, Clock, CheckCircle, Package } from 'lucide-react';

const FarmerBookings: React.FC = () => {
  const { bookings, language, setActiveTab } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-black text-gray-900">
        {language === 'hi' ? 'मेरी बुकिंग' : 'My Bookings'}
      </h2>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-gray-100">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package size={32} className="text-gray-300" />
          </div>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No Bookings Found</p>
          <button 
            onClick={() => setActiveTab('HOME')}
            className="mt-6 text-kisan-green font-black uppercase text-sm border-b-2 border-kisan-green"
          >
            Book Drone Now
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div 
              key={booking.id} 
              className="bg-white border-2 border-gray-50 rounded-3xl p-5 shadow-sm hover:border-kisan-green transition group"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-emerald-50 text-kisan-green px-2 py-0.5 rounded text-[10px] font-black uppercase">
                      {booking.serviceType}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold tracking-tighter">#{booking.id}</span>
                  </div>
                  <p className="font-black text-gray-900">{booking.areaAcre} Acres Field</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-gray-900">₹{booking.totalPrice}</p>
                  <p className="text-[10px] text-gray-400 font-bold">{booking.date}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                 <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${booking.status === BookingStatus.COMPLETED ? 'bg-kisan-green' : 'bg-amber-500 animate-pulse'}`}></div>
                    <span className={`text-xs font-black uppercase ${booking.status === BookingStatus.COMPLETED ? 'text-kisan-green' : 'text-amber-600'}`}>
                      {booking.status}
                    </span>
                 </div>
                 
                 {(booking.status !== BookingStatus.COMPLETED && booking.status !== BookingStatus.CANCELLED) && (
                   <button 
                    onClick={() => setActiveTab('HOME')}
                    className="flex items-center gap-1 text-[10px] font-black text-kisan-green uppercase group-hover:translate-x-1 transition"
                   >
                     Track Live <ChevronRight size={14} />
                   </button>
                 )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmerBookings;
