
import React from 'react';
import { Lock, X } from 'lucide-react';
import { PUBLISHER_SECRET_CODE } from '../constants';

interface SecretModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const SecretModal: React.FC<SecretModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [code, setCode] = React.useState('');
  const [error, setError] = React.useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === PUBLISHER_SECRET_CODE) {
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-4 animate-fade-in">
      <button 
        onClick={onClose}
        className="absolute top-8 left-8 p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
      >
        <X className="text-white" />
      </button>

      <div className="max-w-md w-full glass p-10 rounded-[40px] border border-white/10 text-center">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center mb-8 neon-accent">
          <Lock className="text-white w-10 h-10" />
        </div>
        
        <h2 className="text-3xl font-extrabold text-white mb-3">دخول الناشرين</h2>
        <p className="text-slate-400 mb-8 leading-relaxed">
          يرجى إدخال رمز الناشر الحصري للمتابعة إلى لوحة التحكم.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="أدخل الرمز السري"
              className={`w-full bg-white/5 border ${error ? 'border-red-500 animate-shake' : 'border-white/10'} rounded-2xl py-4 px-6 text-white text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all`}
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-blue-900/20 active:scale-95"
          >
            تأكيد الهوية
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
            للموظفين المصرح لهم فقط
          </p>
        </div>
      </div>
    </div>
  );
};

export default SecretModal;
