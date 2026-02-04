import React from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const Toast = ({ show, message, type, onClose }) => {
  if (!show) return null;
  const isSuccess = type === 'success';
  return (
    <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-full shadow-2xl transition-all duration-300 min-w-[300px] border ${
      isSuccess ? 'bg-black text-white border-emerald-500' : 'bg-white text-red-600 border-red-200'
    }`}>
      {isSuccess ? <CheckCircle className="text-emerald-400 shrink-0" size={18} /> : <AlertCircle className="text-red-500 shrink-0" size={18} />}
      <p className="font-bold text-xs flex-1">{message}</p>
      <button onClick={onClose}><X size={16} className="opacity-50 hover:opacity-100"/></button>
    </div>
  );
};
export default Toast;