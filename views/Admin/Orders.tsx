
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookingStatus, Booking } from '../../types';
import { MOCK_OPERATORS } from '../../constants';
import { 
  Search, 
  Filter, 
  Package, 
  ChevronRight, 
  ArrowLeft, 
  User, 
  MapPin, 
  Clock, 
  IndianRupee, 
  UserPlus, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const AdminOrders: React.FC = () => {
  const { bookings, updateBookingStatus, assignOperator } = useApp();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder = bookings.find(b => b.id === selectedOrderId);

  if (selectedOrder) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSelectedOrderId(null)}
            className="p-2 bg-gray-100 rounded-xl text-gray-600 hover:bg-gray-200 transition"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-black text-gray-900">Order Details</h2>
        </div>

        <div className="bg-white border border-gray-100 rounded-[32px] p-6 shadow-sm space-y-6">
          <div className="flex justify-between items-start border-b border-gray-50 pb-4">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Booking ID</p>
              <h3 className="text-lg font-black text-gray-900">#{selectedOrder.id}</h3>
            </div>
            <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
              selectedOrder.status === BookingStatus.COMPLETED ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
            }`}>
              {selectedOrder.status}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400">
                <User size={14} />
                <span className="text-[10px] font-black uppercase tracking-wider">Farmer</span>
              </div>
              <p className="font-bold text-gray-900">{selectedOrder.farmerName}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={14} />
                <span className="text-[10px] font-black uppercase tracking-wider">Date</span>
              </div>
              <p className="font-bold text-gray-900">{selectedOrder.date}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={14} />
                <span className="text-[10px] font-black uppercase tracking-wider">Area</span>
              </div>
              <p className="font-bold text-gray-900">{selectedOrder.areaAcre} Acres</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400">
                <IndianRupee size={14} />
                <span className="text-[10px] font-black uppercase tracking-wider">Total</span>
              </div>
              <p className="font-bold text-kisan-green text-lg">₹{selectedOrder.totalPrice}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-50">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Service Type</p>
            <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-kisan-green shadow-sm">
                <Package size={20} />
              </div>
              <p className="font-black text-gray-800">{selectedOrder.serviceType}</p>
            </div>
          </div>
        </div>

        {/* Operator Assignment Section */}
        <div className="bg-white border border-gray-100 rounded-[32px] p-6 shadow-sm space-y-4">
          <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
            <UserPlus size={16} className="text-blue-500" />
            {selectedOrder.operatorId ? 'Assigned Operator' : 'Assign Operator'}
          </h4>

          {selectedOrder.operatorId ? (
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-black text-blue-600">
                  {selectedOrder.operatorName?.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-black text-blue-900">{selectedOrder.operatorName}</p>
                  <p className="text-[10px] font-bold text-blue-500 uppercase tracking-tighter">ID: {selectedOrder.operatorId}</p>
                </div>
              </div>
              <CheckCircle2 size={20} className="text-blue-600" />
            </div>
          ) : (
            <div className="space-y-3">
              {MOCK_OPERATORS.map(op => (
                <button 
                  key={op.id}
                  onClick={() => assignOperator(selectedOrder.id, op.id, op.name)}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-blue-50 hover:border-blue-100 border border-transparent transition text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-gray-400 group-hover:text-blue-600 shadow-sm transition">
                      {op.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-800">{op.name}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase">{op.rating} Rating</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-500 transition" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2 pb-6">
           <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => updateBookingStatus(selectedOrder.id, BookingStatus.IN_PROGRESS)}
                className="bg-amber-500 text-white py-4 rounded-2xl font-black text-xs uppercase shadow-lg shadow-amber-100 active:scale-95 transition"
              >
                Mark In Progress
              </button>
              <button 
                onClick={() => updateBookingStatus(selectedOrder.id, BookingStatus.COMPLETED)}
                className="bg-kisan-green text-white py-4 rounded-2xl font-black text-xs uppercase shadow-lg shadow-emerald-100 active:scale-95 transition"
              >
                Complete Order
              </button>
           </div>
           <button 
             onClick={() => updateBookingStatus(selectedOrder.id, BookingStatus.CANCELLED)}
             className="w-full bg-red-50 text-red-500 py-3 rounded-2xl font-black text-xs uppercase active:scale-95 transition"
           >
             Cancel Booking
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900">Global Orders</h2>
        <div className="flex gap-2">
           <button className="p-2 bg-gray-100 rounded-lg text-gray-500"><Search size={18} /></button>
           <button className="p-2 bg-gray-100 rounded-lg text-gray-500"><Filter size={18} /></button>
        </div>
      </div>

      <div className="space-y-3">
        {bookings.map(order => (
          <button 
            key={order.id} 
            onClick={() => setSelectedOrderId(order.id)}
            className="w-full text-left bg-white border border-gray-100 rounded-[24px] p-5 shadow-sm hover:border-kisan-green transition-all flex items-center justify-between group active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-emerald-50 group-hover:text-kisan-green transition-colors">
                <Package size={24} />
              </div>
              <div>
                <p className="text-sm font-black text-gray-900">{order.farmerName}</p>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-tighter">
                    {order.serviceType}
                  </span>
                  <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
                    {order.areaAcre} Ac
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right flex items-center gap-4">
              <div>
                <p className="text-sm font-black text-gray-900">₹{order.totalPrice}</p>
                <p className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                  order.status === BookingStatus.COMPLETED ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {order.status}
                </p>
              </div>
              <ChevronRight size={18} className="text-gray-300 group-hover:text-kisan-green group-hover:translate-x-1 transition-all" />
            </div>
          </button>
        ))}
        {bookings.length === 0 && (
           <div className="py-24 text-center space-y-4">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto opacity-50">
                <AlertCircle size={32} className="text-gray-300" />
              </div>
              <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">No Active Orders</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
