
import React, { useState } from 'react';
import { Icons } from '../ui/Icons';
import { NavigationProps } from '../../types';
import { storageService } from '../../services/storage';

interface MembershipProps extends NavigationProps {
  onClose: () => void;
}

const Membership: React.FC<MembershipProps> = ({ onClose }) => {
  const [accessKey, setAccessKey] = useState('');
  const [status, setStatus] = useState<'idle' | 'validating' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const [isApplying, setIsApplying] = useState(false);
  const [email, setEmail] = useState('');
  const [applicationStatus, setApplicationStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessKey.trim()) return;

    setStatus('validating');
    
    try {
      const isValid = await storageService.validateAccessKey(accessKey);
      if (isValid) {
        setStatus('success');
        setTimeout(() => {
          alert("Welcome to the Vault. (Demo: Access Granted)");
          onClose();
        }, 1500);
      } else {
        setStatus('error');
        setErrorMessage("Invalid Key. Access Denied.");
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage("System Error. Try again.");
    }
  };

  const handleApply = async () => {
    if (!email.trim() || !email.includes('@')) {
       alert("Please enter a valid email.");
       return;
    }
    setApplicationStatus('sending');
    await storageService.submitMembershipApplication(email);
    setApplicationStatus('sent');
  };

  return (
    <div className="fixed inset-0 z-[60] bg-charcoal flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://picsum.photos/id/447/1920/1080')] bg-cover bg-center grayscale" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/50" />

      <button 
        onClick={onClose}
        className="absolute top-8 right-8 z-50 text-cream/50 hover:text-white transition-colors flex items-center gap-2 text-xs uppercase tracking-widest"
      >
        Close <Icons.X size={18} />
      </button>

      <div className="relative z-20 max-w-md w-full text-center">
        <div className="mb-12">
          <Icons.ShieldCheck size={48} className="text-gold mx-auto mb-6 opacity-80" strokeWidth={1} />
          <h2 className="font-serif text-4xl text-cream mb-4">The Collector's Circle</h2>
          <p className="text-cream/60 font-light leading-relaxed">
            Enter your private key to access the vault, or request an invitation from a standing member.
          </p>
        </div>

        {status === 'success' ? (
           <div className="p-6 bg-white/5 border border-gold/30 animate-in zoom-in-95">
             <p className="text-gold text-lg font-serif">Access Granted</p>
             <div className="w-full h-1 bg-gold/30 mt-4 overflow-hidden">
               <div className="h-full bg-gold animate-progress"></div>
             </div>
           </div>
        ) : (
          <form className="space-y-6" onSubmit={handleUnlock}>
            <div className="relative">
              <input 
                type="password" 
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Enter Private Key" 
                className={`w-full bg-white/5 border px-6 py-4 text-center text-cream placeholder-cream/20 tracking-[0.5em] focus:outline-none transition-colors font-mono text-lg rounded-sm ${status === 'error' ? 'border-red-500 text-red-100' : 'border-white/10 focus:border-gold'}`}
              />
            </div>
            {status === 'error' && <p className="text-red-400 text-xs tracking-widest uppercase">{errorMessage}</p>}
            
            <button 
              type="submit" 
              disabled={status === 'validating'}
              className="w-full bg-gold text-charcoal py-4 text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors disabled:opacity-50"
            >
              {status === 'validating' ? 'Verifying...' : 'Unlock Vault'}
            </button>
          </form>
        )}

        <div className="mt-12 pt-12 border-t border-white/5">
          {!isApplying ? (
            <>
              <p className="text-xs text-cream/30 uppercase tracking-widest mb-4">No Access?</p>
              <button 
                onClick={() => setIsApplying(true)}
                className="text-cream/60 hover:text-gold border-b border-cream/20 hover:border-gold pb-1 transition-colors text-sm font-light"
              >
                Apply for Patron Status
              </button>
            </>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {applicationStatus === 'sent' ? (
                <p className="text-gold text-sm italic">Application received. We will be in touch.</p>
              ) : (
                <>
                   <p className="text-xs text-cream/30 uppercase tracking-widest">Enter Email for Waitlist</p>
                   <div className="flex gap-2">
                     <input 
                       type="email" 
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       placeholder="email@address.com" 
                       className="bg-transparent border-b border-white/10 py-1 flex-1 text-cream outline-none text-sm"
                     />
                     <button 
                       onClick={handleApply}
                       disabled={applicationStatus === 'sending'}
                       className="text-gold text-xs uppercase tracking-widest hover:text-white"
                     >
                       {applicationStatus === 'sending' ? '...' : 'Send'}
                     </button>
                   </div>
                   <button onClick={() => setIsApplying(false)} className="text-[10px] text-cream/30 hover:text-white mt-2">Cancel</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Membership;
