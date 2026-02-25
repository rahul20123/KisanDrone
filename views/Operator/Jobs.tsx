
import React from 'react';
import { useApp } from '../../context/AppContext';
import { BookingStatus } from '../../types';
import { Wallet, MapPin, CheckCircle, Clock, Navigation, Radio } from 'lucide-react';

const OperatorJobs: React.FC = () => {
  const { bookings, walletBalance, updateBookingStatus, user, operatorLocation } = useApp();

  const activeJobs = bookings.filter(b => b.status !== BookingStatus.COMPLETED && b.status !== BookingStatus.CANCELLED);
  const completedJobs = bookings.filter(b => b.status === BookingStatus.COMPLETED);

  return (
    <div className="space-y-6">
      {/* Earnings Header */}
      <div className="bg-gradient-to-br from-kisan-green to-emerald-700 p-6 rounded-3xl text-white shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-xs opacity-80 font-bold uppercase tracking-wider">Available Balance</p>
            <h2 className="text-4xl font-bold">₹{walletBalance}</h2>
          </div>
          <Wallet size={40} className="opacity-30" />
        </div>
        <button className="w-full bg-white/20 py-2 rounded-lg font-bold text-sm backdrop-blur-sm border border-white/10">
          Withdraw to Bank
        </button>
      </div>

      {operatorLocation && (
        <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl flex items-center gap-3 animate-in slide-in-from-top-4">
           <div className="relative">
              <Radio size={20} className="text-blue-600" />
              <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-50"></div>
           </div>
           <p className="text-xs font-bold text-blue-900">Live Location Sharing Active</p>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <Clock size={20} className="text-amber-500" />
          Pending Assignments ({activeJobs.length})
        </h3>
        
        {activeJobs.length === 0 ? (
          <div className="bg-gray-50 p-10 rounded-2xl text-center border border-dashed border-gray-200">
            <p className="text-gray-400">No new jobs assigned yet</p>
          </div>
        ) : (
          activeJobs.map(job => (
            <div key={job.id} className="bg-white border border-gray-200 p-5 rounded-2xl shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-lg">{job.serviceType}</p>
                  <p className="text-sm text-gray-500">Farmer: {job.farmerName}</p>
                </div>
                <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">
                  {job.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={16} /> {job.areaAcre} Acres
                </div>
                <div className="flex items-center gap-2 text-kisan-green font-bold">
                  Earnings: ₹400
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                {job.status === BookingStatus.PENDING && (
                   <button 
                   onClick={() => updateBookingStatus(job.id, BookingStatus.ASSIGNED)}
                   className="flex-1 bg-kisan-green text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition"
                 >
                   Accept Job
                 </button>
                )}
                {job.status === BookingStatus.ASSIGNED && (
                  <button 
                    onClick={() => updateBookingStatus(job.id, BookingStatus.ON_THE_WAY)}
                    className="flex-1 bg-blue-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition"
                  >
                    <Navigation size={18} /> Start Navigation
                  </button>
                )}
                {job.status === BookingStatus.ON_THE_WAY && (
                   <button 
                    onClick={() => updateBookingStatus(job.id, BookingStatus.IN_PROGRESS)}
                    className="flex-1 bg-amber-500 text-white py-3 rounded-xl font-bold active:scale-95 transition"
                  >
                    Arrived & Start Work
                  </button>
                )}
                {job.status === BookingStatus.IN_PROGRESS && (
                  <button 
                    onClick={() => updateBookingStatus(job.id, BookingStatus.COMPLETED)}
                    className="flex-1 bg-kisan-green text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition"
                  >
                    <CheckCircle size={18} /> Complete & Upload Proof
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800">Recent Completed Work</h3>
        {completedJobs.map(job => (
          <div key={job.id} className="bg-gray-50 p-4 rounded-xl flex items-center justify-between border border-gray-100">
            <div>
              <p className="font-bold text-sm">{job.serviceType}</p>
              <p className="text-xs text-gray-400">{job.date} • {job.areaAcre} Acres</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-kisan-green">+₹400</p>
              <p className="text-[10px] text-gray-400">Commission Credited</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OperatorJobs;
