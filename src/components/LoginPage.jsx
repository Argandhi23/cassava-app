import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Lock, Mail, Loader2, ArrowRight } from 'lucide-react';

const LoginPage = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setErrorMsg('Email atau Password salah!');
      setLoading(false);
    } else {
      onLoginSuccess(data.session);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-sm w-full p-8 rounded-3xl shadow-xl border border-gray-100">
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-black text-white p-2 rounded-lg"><span className="text-xl">🍠</span></div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">Cassava.co</h1>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-sm text-gray-500 mb-6">Masuk untuk mengelola bisnis.</p>

        {errorMsg && (
          <div className="bg-red-50 text-red-600 text-xs font-bold p-3 rounded-xl mb-4 border border-red-100 flex items-center gap-2">
            ⚠️ {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <div className="relative">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} 
                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 rounded-xl border border-transparent focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 font-medium text-gray-900 outline-none transition" 
                placeholder="Email Address" />
              <Mail className="absolute left-3 top-4 text-gray-400" size={18} />
            </div>
          </div>
          <div>
            <div className="relative">
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} 
                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 rounded-xl border border-transparent focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 font-medium text-gray-900 outline-none transition" 
                placeholder="Password" />
              <Lock className="absolute left-3 top-4 text-gray-400" size={18} />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3.5 bg-black hover:bg-gray-800 text-white font-bold rounded-xl transition-all active:scale-95 flex justify-center items-center gap-2">
            {loading ? <Loader2 className="animate-spin" size={20}/> : <>Login <ArrowRight size={18}/></>}
          </button>
        </form>
      </div>
    </div>
  );
};
export default LoginPage;