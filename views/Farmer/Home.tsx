
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { TRANSLATIONS } from '../../constants';
import { ServiceType, BookingStatus } from '../../types';
import MapPicker from '../../components/MapPicker';
import { Droplet, Sprout, Search, ChevronRight, AlertCircle, Sparkles, IndianRupee, Info, Camera, Upload, X, Navigation, Plane, Send, MessageSquare, AlertTriangle, Tag, Image as ImageIcon } from 'lucide-react';
import { getCropInsights, ChatMessage } from '../../services/geminiService';

const FarmerHome: React.FC = () => {
  const { language, addBooking, user, bookings, operatorLocation } = useApp();
  const t = TRANSLATIONS[language];
  
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [area, setArea] = useState(0);
  
  // AI Chat States
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentQuery, setCurrentQuery] = useState('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isLoadingInsight]);

  // Check for active trackable booking
  const activeBooking = bookings.find(b => 
    b.status === BookingStatus.ASSIGNED || 
    b.status === BookingStatus.ON_THE_WAY || 
    b.status === BookingStatus.IN_PROGRESS
  );

  const getRate = (type: ServiceType | null) => {
    switch(type) {
      case ServiceType.PESTICIDE: return 500;
      case ServiceType.FERTILIZER: return 600;
      case ServiceType.SURVEY: return 300;
      default: return 500;
    }
  };

  const handleBooking = () => {
    if (!selectedService || area <= 0) return;
    const rate = getRate(selectedService);
    addBooking({
      farmerId: user?.id || 'f1',
      farmerName: user?.name || 'Kishan Lal',
      serviceType: selectedService,
      areaAcre: area,
      totalPrice: area * rate,
      farmLocation: { lat: 28.6139, lng: 77.2090 }
    });
    setStep(4);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setImageError(null);
    
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setImageError(language === 'hi' ? "फोटो बहुत बड़ी है (5MB से कम चुनें)" : "Image too large (Choose under 5MB)");
        return;
      }

      const reader = new FileReader();
      reader.onloadstart = () => setIsLoadingInsight(false);
      reader.onerror = () => {
        setImageError(language === 'hi' ? "फोटो लोड करने में समस्या आई" : "Error loading photo");
      };
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        e.target.value = '';
      };
      
      try {
        reader.readAsDataURL(file);
      } catch (err) {
        setImageError(language === 'hi' ? "कैमरा/गैलरी एक्सेस में समस्या" : "Problem accessing camera/gallery");
      }
    }
  };

  const handleSendChat = async () => {
    if (!currentQuery.trim() && !selectedImage) return;
    
    const newUserMessage: ChatMessage = {
      role: 'user',
      text: currentQuery || (language === 'hi' ? "इस फोटो का विश्लेषण करें" : "Analyze this photo"),
      image: selectedImage || undefined
    };

    const updatedHistory = [...chatMessages, newUserMessage];
    setChatMessages(updatedHistory);
    setCurrentQuery('');
    setSelectedImage(null);
    setIsLoadingInsight(true);

    const aiResponse = await getCropInsights(updatedHistory, language);
    
    setChatMessages(prev => [...prev, {
      role: 'model',
      text: aiResponse || (language === 'hi' ? "क्षमा करें, मैं अभी जवाब नहीं दे सकता।" : "Sorry, I cannot respond right now.")
    }]);
    setIsLoadingInsight(false);
  };

  const services = [
    { type: ServiceType.PESTICIDE, icon: <Droplet className="text-blue-500" />, label: t.pesticide, rate: 500 },
    { type: ServiceType.FERTILIZER, icon: <Sprout className="text-emerald-500" />, label: t.fertilizer, rate: 600 },
    { type: ServiceType.SURVEY, icon: <Search className="text-amber-500" />, label: t.survey, rate: 300 },
  ];

  if (activeBooking && step !== 4) {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">{language === 'hi' ? 'ड्रोन ट्रैकिंग' : 'Drone Tracking'}</h2>
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
            {activeBooking.status}
          </span>
        </div>

        <div className="relative w-full h-80 bg-slate-100 rounded-3xl overflow-hidden shadow-inner border border-gray-200">
           <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
           <svg className="absolute inset-0 w-full h-full">
              <circle cx="50%" cy="50%" r="8" fill="#10b981" stroke="white" strokeWidth="2" />
              <text x="50%" y="45%" textAnchor="middle" className="text-[10px] font-bold fill-emerald-800">
                {language === 'hi' ? 'आपका खेत' : 'Your Farm'}
              </text>
              {operatorLocation && (
                 <g className="transition-all duration-1000">
                    <circle cx="40%" cy="30%" r="20" fill="rgba(59, 130, 246, 0.2)" className="animate-ping" />
                    <circle cx="40%" cy="30%" r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                    <text x="40%" y="25%" textAnchor="middle" className="text-[10px] font-bold fill-blue-800">
                      {language === 'hi' ? 'ड्रोन' : 'Drone'}
                    </text>
                    <line x1="40%" y1="30%" x2="50%" y2="50%" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
                 </g>
              )}
           </svg>
           <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg border border-white/20">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <Plane size={20} />
                 </div>
                 <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">{language === 'hi' ? 'ऑपरेटर' : 'Operator'}</p>
                    <p className="font-bold text-gray-900">{activeBooking.operatorName || 'Rahul Operator'}</p>
                 </div>
                 <div className="ml-auto text-right">
                    <p className="text-xs text-gray-500 font-bold uppercase">ETA</p>
                    <p className="font-bold text-kisan-green">8 {language === 'hi' ? 'मिनट' : 'Mins'}</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <AlertCircle size={48} className="text-kisan-green" />
        </div>
        <h2 className="text-2xl font-bold mb-2 text-gray-900">
          {language === 'hi' ? 'बुकिंग सफल रही!' : 'Booking Successful!'}
        </h2>
        <p className="text-gray-500 mb-8 px-6">
          {language === 'hi' 
            ? 'आपका ऑर्डर कन्फर्म हो गया है। जल्द ही ऑपरेटर आपसे संपर्क करेगा।' 
            : 'Your order is confirmed. A drone operator will reach your farm shortly.'}
        </p>
        <button 
          onClick={() => { setStep(1); setArea(0); setSelectedService(null); setChatMessages([]); }}
          className="bg-kisan-green text-white px-12 py-4 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition"
        >
          {language === 'hi' ? 'मुख्य पृष्ठ पर जाएं' : 'Go Back Home'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Advisor Chat - Redesigned to be more compact and matches reference */}
      <div className="bg-[#043628] text-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col border border-emerald-800/50">
        <div className="p-4 bg-[#054a37] flex items-center gap-2 border-b border-emerald-800/30">
          <Sparkles size={22} className="text-emerald-400" />
          <h3 className="text-lg font-bold tracking-tight">AI Advisor / सलाह</h3>
        </div>
        
        <div className="flex-1 min-h-[220px] max-h-[350px] overflow-y-auto p-4 space-y-4">
          {chatMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 py-10 opacity-90 animate-in fade-in duration-700">
              <div className="w-20 h-20 bg-emerald-800/30 rounded-[24px] flex items-center justify-center mb-6">
                <MessageSquare size={40} className="text-emerald-400/60" />
              </div>
              <p className="text-sm font-semibold max-w-[240px] leading-relaxed text-emerald-100/80">
                {language === 'hi' 
                  ? 'अपनी फसल की फोटो भेजें या समस्या लिखें। मैं आपकी सहायता करूँगा।' 
                  : 'Send a photo of your crop or describe the problem. I will assist you.'}
              </p>
            </div>
          ) : (
            chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#0b6e51] text-white rounded-tr-none shadow-md' 
                    : 'bg-[#08523c] text-emerald-50 rounded-tl-none border border-emerald-800/50 shadow-md'
                }`}>
                  {msg.image && (
                    <img src={msg.image} alt="Crop" className="w-full max-h-40 object-cover rounded-xl mb-2 border border-emerald-700/50 shadow-sm" />
                  )}
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))
          )}
          {isLoadingInsight && (
            <div className="flex justify-start">
              <div className="bg-[#08523c] text-emerald-300 rounded-2xl rounded-tl-none p-3 text-sm flex items-center gap-2 border border-emerald-800/50">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest">{language === 'hi' ? 'सोच रहा हूँ' : 'Thinking'}</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="p-4 bg-[#032a1f] space-y-3">
          {imageError && (
            <div className="flex items-center gap-2 bg-red-500/20 text-red-200 p-2 rounded-xl text-[10px] font-bold animate-in slide-in-from-top-1">
              <AlertTriangle size={12} />
              <span>{imageError}</span>
              <button onClick={() => setImageError(null)} className="ml-auto opacity-60"><X size={10}/></button>
            </div>
          )}

          {selectedImage && (
            <div className="flex items-center gap-2 bg-[#053d2e] p-2 rounded-2xl border border-emerald-800/50 animate-in zoom-in-95">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-emerald-500/30">
                <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                <button onClick={() => setSelectedImage(null)} className="absolute top-0 right-0 bg-red-500 text-white p-0.5">
                  <X size={10} />
                </button>
              </div>
              <p className="text-[10px] font-bold text-emerald-300 uppercase">{language === 'hi' ? 'फोटो तैयार है' : 'Photo Ready'}</p>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder={language === 'hi' ? 'यहाँ लिखें...' : 'Type message...'}
                className="w-full bg-[#053d2e]/80 border border-emerald-800/50 rounded-2xl pl-4 pr-4 py-3 text-sm focus:border-emerald-500 outline-none text-white placeholder-emerald-100/30 transition shadow-inner"
                value={currentQuery}
                onChange={(e) => setCurrentQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendChat()}
              />
            </div>
            <button 
              onClick={handleSendChat}
              disabled={isLoadingInsight || (!currentQuery.trim() && !selectedImage)}
              className="w-12 h-12 bg-[#0b6e51] text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition disabled:opacity-30 border border-emerald-400/10"
            >
              <Send size={20} />
            </button>
          </div>

          <div className="flex gap-2">
            <input type="file" id="cameraInput" accept="image/*" capture="environment" className="sr-only" onChange={handleImageChange} />
            <input type="file" id="galleryInput" accept="image/*" className="sr-only" onChange={handleImageChange} />
            <label htmlFor="cameraInput" className="flex-1 flex items-center justify-center gap-2 bg-[#054a37] hover:bg-[#065c45] border border-emerald-800/50 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest cursor-pointer active:scale-95 transition shadow-sm">
              <Camera size={16} /> {language === 'hi' ? 'CAMERA' : 'CAMERA'}
            </label>
            <label htmlFor="galleryInput" className="flex-1 flex items-center justify-center gap-2 bg-[#054a37] hover:bg-[#065c45] border border-emerald-800/50 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest cursor-pointer active:scale-95 transition shadow-sm">
              <ImageIcon size={16} /> {language === 'hi' ? 'GALLERY' : 'GALLERY'}
            </label>
          </div>
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-4 animate-in fade-in duration-500 pt-2">
          <div className="flex items-center gap-2 px-1">
            <Tag size={18} className="text-kisan-green" />
            <h2 className="text-xl font-bold text-gray-800">{t.selectService}</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {services.map(s => (
              <button 
                key={s.type}
                onClick={() => { setSelectedService(s.type); setStep(2); }}
                className="flex items-center justify-between p-5 bg-white border-2 border-transparent rounded-2xl shadow-sm hover:border-kisan-green hover:bg-emerald-50/30 transition-all group relative overflow-hidden"
              >
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-white group-hover:shadow-sm transition">
                    {s.icon}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900 text-lg">{s.label}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="bg-kisan-green/10 text-kisan-green px-2 py-0.5 rounded-lg text-sm font-black">
                        ₹{s.rate}
                      </span>
                      <span className="text-xs text-gray-400 font-bold uppercase">/ {language === 'hi' ? 'एकड़' : 'Acre'}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1 relative z-10">
                   <ChevronRight className="text-gray-300 group-hover:text-kisan-green transition-transform group-hover:translate-x-1" />
                </div>
                {/* Visual accent */}
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-gray-100 group-hover:bg-kisan-green transition-colors"></div>
              </button>
            ))}
          </div>

          <div className="p-4 bg-gray-100 rounded-2xl text-[10px] text-gray-500 font-bold uppercase tracking-wider flex items-center gap-2 justify-center">
            <Info size={14} className="text-gray-400" />
            {language === 'hi' ? 'कीमतों में ऑपरेटर शुल्क शामिल है' : 'Prices include operator charges'}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="flex items-center justify-between">
             <button onClick={() => setStep(1)} className="text-kisan-green font-bold flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-full text-sm">
               <ChevronRight className="rotate-180" size={18} /> {language === 'hi' ? 'पीछे' : 'Back'}
             </button>
             <div className="text-right flex items-center gap-2">
               <span className="text-[10px] text-gray-400 font-bold uppercase">{selectedService}</span>
               <span className="bg-emerald-600 px-3 py-1 rounded-full text-xs font-black text-white">₹{getRate(selectedService)}/Acre</span>
             </div>
          </div>
          <MapPicker onAreaCalculated={setArea} />
          {area > 0 && (
            <div className="bg-emerald-50 border-2 border-emerald-100 p-5 rounded-3xl flex justify-between items-center animate-in fade-in slide-in-from-bottom-2">
              <div>
                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">{language === 'hi' ? 'मापा गया क्षेत्रफल' : 'Measured Area'}</p>
                <p className="text-3xl font-black text-emerald-900">{area} <span className="text-lg font-bold">{language === 'hi' ? 'एकड़' : 'Acres'}</span></p>
              </div>
              <div className="h-12 w-[1px] bg-emerald-200"></div>
              <div className="text-right">
                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">{language === 'hi' ? 'अनुमानित शुल्क' : 'Est. Total'}</p>
                <p className="text-3xl font-black text-emerald-900">₹{Math.round(area * getRate(selectedService))}</p>
              </div>
            </div>
          )}
          {area > 0 && (
            <button 
              onClick={() => setStep(3)}
              className="w-full bg-kisan-green text-white py-5 rounded-2xl text-xl font-black shadow-lg shadow-emerald-200 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              {language === 'hi' ? 'आगे बढ़ें' : 'Continue'}
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="flex items-center justify-between">
             <button onClick={() => setStep(2)} className="text-kisan-green font-bold flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-full text-sm">
               <ChevronRight className="rotate-180" size={18} /> {language === 'hi' ? 'वापस मापें' : 'Back to Map'}
             </button>
             <h2 className="text-xl font-bold text-gray-900">{language === 'hi' ? 'बिल विवरण' : 'Bill Details'}</h2>
          </div>

          <div className="bg-white border-2 border-gray-100 p-6 rounded-[32px] shadow-sm space-y-5 relative">
            <div className="flex justify-between items-center pb-4 border-b border-dashed">
              <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">{language === 'hi' ? 'सेवा' : 'Service'}</span>
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center scale-90">
                    {services.find(s => s.type === selectedService)?.icon}
                 </div>
                 <span className="font-bold text-gray-900">{selectedService}</span>
              </div>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-dashed">
              <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">{language === 'hi' ? 'कुल क्षेत्रफल' : 'Total Area'}</span>
              <span className="font-bold text-gray-900 text-lg">{area} {language === 'hi' ? 'एकड़' : 'Acres'}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-dashed">
              <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">{language === 'hi' ? 'प्रति एकड़ दर' : 'Rate per Acre'}</span>
              <span className="font-bold text-gray-900">₹{getRate(selectedService)}</span>
            </div>
            
            <div className="pt-4 mt-2">
               <div className="flex justify-between items-center">
                  <span className="font-black text-gray-900 text-lg">{language === 'hi' ? 'कुल देय राशि' : 'Total Payable'}</span>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 font-bold uppercase leading-none mb-1">{language === 'hi' ? 'अनुमानित' : 'Estimated Total'}</p>
                    <span className="font-black text-4xl text-kisan-green tracking-tight">₹{Math.round(area * getRate(selectedService))}</span>
                  </div>
               </div>
            </div>

            {/* Price Guarantee Badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-[10px] font-black px-4 py-1 rounded-full shadow-sm whitespace-nowrap uppercase tracking-widest">
              Best Price Guaranteed
            </div>
          </div>

          <div className="flex gap-3 p-5 bg-blue-50/50 rounded-3xl text-blue-800 text-xs font-medium border border-blue-100">
            <span className="shrink-0 bg-blue-100 p-1.5 rounded-lg text-blue-600"><Info size={18} /></span>
            <p className="leading-relaxed">
              {language === 'hi' 
                ? 'कीमत में सभी टैक्स और ऑपरेटर शुल्क शामिल हैं। बुकिंग के बाद कोई अतिरिक्त शुल्क नहीं लगेगा।' 
                : 'Price includes all taxes and operator fees. No hidden charges after booking.'}
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <button 
              onClick={handleBooking} 
              className="w-full bg-kisan-green text-white py-5 rounded-2xl text-2xl font-black shadow-xl shadow-emerald-200 active:scale-95 transition-all flex flex-col items-center leading-none"
            >
              <span className="mb-1">{language === 'hi' ? 'बुकिंग पक्की करें' : 'Confirm Booking'}</span>
              <span className="text-xs font-bold opacity-80 uppercase tracking-widest">₹{Math.round(area * getRate(selectedService))} Total</span>
            </button>
            <p className="text-center text-[10px] text-gray-400 font-bold uppercase">Safe & Secure Payment via UPI</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerHome;
