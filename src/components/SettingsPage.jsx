import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Lock, Mail, Save, AlertCircle } from 'lucide-react';

const SettingsPage = ({ session, showToast }) => {
  const [newEmail, setNewEmail] = useState(session?.user?.email || '');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    const updates = {};
    if (newEmail !== session?.user?.email) updates.email = newEmail;
    if (newPassword) updates.password = newPassword;

    if (Object.keys(updates).length === 0) {
      showToast("Tidak ada perubahan.", "error");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.updateUser(updates);

    if (error) showToast(`Gagal: ${error.message}`, "error");
    else {
      showToast("Profil berhasil diperbarui!", "success");
      setNewPassword('');
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 max-w-lg mx-auto mt-10">
      <div className="mb-8 text-center">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">⚙️</div>
        <h2 className="text-xl font-black text-gray-900">Pengaturan Akun</h2>
        <p className="text-sm text-gray-500">Kelola akses keamanan aplikasi</p>
      </div>

      <form onSubmit={handleUpdate} className="space-y-5">
        <div>
          <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Email</label>
          <div className="relative">
            <input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border-none font-bold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500" />
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Password Baru</label>
          <div className="relative">
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="••••••" className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border-none font-bold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500 placeholder-gray-300" />
            <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 transition active:scale-95 flex justify-center items-center gap-2">
          {loading ? 'Menyimpan...' : <><Save size={18}/> Simpan Perubahan</>}
        </button>
      </form>
    </div>
  );
};
export default SettingsPage;