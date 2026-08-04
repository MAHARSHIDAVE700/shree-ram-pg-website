import React, { useState, useEffect } from 'react';
import { X, Calendar, Send, CheckCircle2 } from 'lucide-react';
import { PROPERTY_DETAILS } from '../data/propertyData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoom?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedRoom = 'Single',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    roomPreference: preselectedRoom,
    moveInDate: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedRoom) {
      setFormData(prev => ({ ...prev, roomPreference: preselectedRoom }));
    }
  }, [preselectedRoom]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formattedMessage = 
      `*New Visit Request - ${PROPERTY_DETAILS.name}*\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `✉️ *Email:* ${formData.email}\n` +
      `🛏️ *Room Preference:* ${formData.roomPreference}\n` +
      `📅 *Expected Move-in Date:* ${formData.moveInDate || 'Not specified'}\n` +
      `💬 *Message:* ${formData.message || 'No additional message'}`;

    const cleanPhone = PROPERTY_DETAILS.whatsapp.replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(formattedMessage)}`;

    window.open(whatsappUrl, '_blank');
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#FDFBF7] border border-sky-200 p-8 sm:p-10 shadow-2xl overflow-hidden text-slate-900">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 border border-slate-200 text-slate-600 hover:text-sky-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 mb-6 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-outfit text-3xl font-black text-slate-900 mb-2">Opening WhatsApp!</h3>
            <p className="text-slate-600 text-sm max-w-sm mb-6 font-medium leading-relaxed">
              Thank you, <span className="text-sky-600 font-bold">{formData.name}</span>. We are opening WhatsApp to send your booking details directly to <span className="text-sky-600 font-bold">{PROPERTY_DETAILS.name}</span>.
            </p>
            <a
              href={`https://wa.me/${PROPERTY_DETAILS.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                `*New Visit Request - ${PROPERTY_DETAILS.name}*\n\n` +
                `👤 *Name:* ${formData.name}\n` +
                `📞 *Phone:* ${formData.phone}\n` +
                `✉️ *Email:* ${formData.email}\n` +
                `🛏️ *Room Preference:* ${formData.roomPreference}\n` +
                `📅 *Expected Move-in Date:* ${formData.moveInDate || 'Not specified'}\n` +
                `💬 *Message:* ${formData.message || 'No additional message'}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors mb-6 shadow-md"
            >
              <span>Click Here if WhatsApp didn't open</span>
            </a>
            <div>
              <button
                onClick={onClose}
                className="text-xs font-mono text-slate-500 hover:text-slate-800 underline"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center space-x-2 text-sky-600 mb-2 font-mono text-xs font-bold">
              <Calendar className="w-4 h-4" />
              <span>VISIT RESERVATION</span>
            </div>

            <h3 className="font-outfit text-3xl font-black text-slate-900 mb-2">
              Book a Visit to {PROPERTY_DETAILS.name}
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mb-8 font-medium leading-relaxed">
              Nagalpur Road, Mehsana, Gujarat. Choose your room preference to schedule a tour.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Patel"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:border-sky-500 transition-colors shadow-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 81401 50700"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:border-sky-500 transition-colors shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:border-sky-500 transition-colors shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                    Room Preference *
                  </label>
                  <select
                    value={formData.roomPreference}
                    onChange={e => setFormData({ ...formData, roomPreference: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors shadow-sm"
                  >
                    <option value="Single">Private Single Room</option>
                    <option value="Double Sharing">Double Sharing Suite</option>
                    <option value="Triple Sharing">Triple Sharing Room</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                    Expected Move-in Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.moveInDate}
                    onChange={e => setFormData({ ...formData, moveInDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                  Message / Special Enquiries
                </label>
                <textarea
                  rows={3}
                  placeholder="Ask any questions about pricing, food menu, or room availability..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:border-sky-500 transition-colors shadow-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-outfit font-extrabold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2 shadow-lg shadow-sky-500/20"
              >
                <span>CONFIRM VISIT REQUEST</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
