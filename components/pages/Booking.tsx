
import React, { useState } from 'react';
import { Icons } from '../ui/Icons';
import { NavigationProps } from '../../types';
import { storageService } from '../../services/storage';

interface BookingProps extends NavigationProps {
  onClose: () => void;
}

const Booking: React.FC<BookingProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    interest: 'Acquisition Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await storageService.saveInquiry(formData);
      setSuccess(true);
    } catch (error) {
      console.error("Failed to submit inquiry", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[60] bg-charcoal/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="max-w-3xl w-full bg-[#0F0F0F] border border-white/10 shadow-2xl relative">
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-cream/50 hover:text-white transition-colors"
        >
          <Icons.X size={24} strokeWidth={1} />
        </button>

        <div className="flex flex-col md:flex-row h-full">
          {/* Info Side */}
          <div className="hidden md:flex md:w-1/3 bg-[#151515] p-10 flex-col justify-between border-r border-white/5">
             <div>
               <h3 className="font-serif text-2xl text-cream mb-6">Concierge</h3>
               <p className="text-cream/50 font-light text-sm leading-relaxed mb-8">
                 Our specialists are available to arrange private viewings, discuss provenance, or facilitate acquisition logistics.
               </p>
               <div className="space-y-4">
                 <div className="flex items-center gap-3 text-xs text-gold uppercase tracking-widest">
                   <Icons.Phone size={14} /> +44 20 7123 4567
                 </div>
                 <div className="flex items-center gap-3 text-xs text-gold uppercase tracking-widest">
                   <Icons.Mail size={14} /> private@plassio.com
                 </div>
               </div>
             </div>
             <div className="text-[10px] text-cream/20 uppercase tracking-widest">
               London • New York • Tokyo
             </div>
          </div>

          {/* Form Side */}
          <div className="w-full md:w-2/3 p-10">
            {success ? (
              <div className="h-full flex flex-col justify-center items-center text-center space-y-6 animate-in zoom-in-95 duration-500">
                <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center text-gold mb-4">
                  <Icons.ShieldCheck size={32} />
                </div>
                <h2 className="font-serif text-3xl text-cream">Request Received</h2>
                <p className="text-cream/60 font-light max-w-xs mx-auto">
                  Thank you, {formData.firstName}. Your inquiry has been securely transmitted to our concierge desk. We will respond within 24 hours.
                </p>
                <button 
                  onClick={onClose}
                  className="mt-8 px-8 py-3 bg-white/5 text-gold border border-gold/30 font-medium text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-charcoal transition-all"
                >
                  Return to Salon
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-3xl text-cream mb-8">Request Private Viewing</h2>
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-cream/40">First Name</label>
                      <input 
                        required 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        type="text" 
                        className="w-full bg-transparent border-b border-white/10 py-2 text-cream focus:border-gold outline-none transition-colors" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-cream/40">Last Name</label>
                      <input 
                        required
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        type="text" 
                        className="w-full bg-transparent border-b border-white/10 py-2 text-cream focus:border-gold outline-none transition-colors" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-cream/40">Email Address</label>
                    <input 
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email" 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-cream focus:border-gold outline-none transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-cream/40">Interest</label>
                     <select 
                       name="interest"
                       value={formData.interest}
                       onChange={handleChange}
                       className="w-full bg-transparent border-b border-white/10 py-2 text-cream focus:border-gold outline-none transition-colors"
                     >
                       <option className="bg-charcoal" value="Acquisition Inquiry">Acquisition Inquiry</option>
                       <option className="bg-charcoal" value="Private Viewing Request">Private Viewing Request</option>
                       <option className="bg-charcoal" value="Valuation Service">Valuation Service</option>
                       <option className="bg-charcoal" value="Membership Application">Membership Application</option>
                     </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-cream/40">Message</label>
                    <textarea 
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3} 
                      className="w-full bg-transparent border-b border-white/10 py-2 text-cream focus:border-gold outline-none transition-colors resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="px-8 py-3 bg-gold text-charcoal font-medium text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>Processing...</>
                      ) : 'Submit Request'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
