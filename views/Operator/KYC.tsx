
import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, FileText, Camera, CheckCircle2, AlertCircle } from 'lucide-react';

const OperatorKYC: React.FC = () => {
  const { user } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="text-center py-8">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-kisan-green">
          <ShieldCheck size={40} />
        </div>
        <h2 className="text-2xl font-black text-gray-900">KYC Verification</h2>
        <p className="text-sm text-gray-500 font-medium">Verify your documents to start receiving jobs</p>
      </div>

      <div className="bg-white rounded-[32px] border-2 border-gray-50 p-6 space-y-6">
        <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
          <div className="flex items-center gap-3">
             <CheckCircle2 className="text-emerald-600" size={24} />
             <div>
               <p className="font-black text-emerald-900 text-sm">Status: Verified</p>
               <p className="text-[10px] text-emerald-600 font-bold">Expires: 12 Oct 2025</p>
             </div>
          </div>
        </div>

        <div className="space-y-4">
           <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Uploaded Documents</h4>
           
           <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-3">
                 <FileText size={20} className="text-gray-400" />
                 <span className="text-sm font-bold text-gray-700">Aadhar Card</span>
              </div>
              <CheckCircle2 size={16} className="text-kisan-green" />
           </div>

           <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-3">
                 <Camera size={20} className="text-gray-400" />
                 <span className="text-sm font-bold text-gray-700">Drone License</span>
              </div>
              <CheckCircle2 size={16} className="text-kisan-green" />
           </div>
        </div>
      </div>

      <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex gap-3">
        <AlertCircle size={20} className="text-blue-500 shrink-0" />
        <p className="text-[10px] text-blue-700 font-bold leading-relaxed uppercase">
          Your data is encrypted and stored securely according to government guidelines.
        </p>
      </div>
    </div>
  );
};

export default OperatorKYC;
