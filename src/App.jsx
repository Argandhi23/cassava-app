import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from './supabaseClient';
import { 
  RefreshCw, Wallet, TrendingDown, ShoppingBag, PlusCircle, Filter, 
  Pencil, Download, ChevronRight, LogOut, Settings, Loader2 
} from 'lucide-react';

// UI Components
import Toast from './components/ui/Toast';
import CardStat from './components/ui/CardStat';
import ProductInput from './components/ui/ProductInput';

// Page Components
import HistoryItem from './components/HistoryItem';
import ReportTable from './components/ReportTable';
import LoginPage from './components/LoginPage';
import SettingsPage from './components/SettingsPage';

export default function App() {
  // --- STATE MANAGEMENT ---
  const [session, setSession] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('input');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [editingId, setEditingId] = useState(null); 
  const [filterDate, setFilterDate] = useState({
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0], 
    end: new Date().toISOString().split('T')[0] 
  });

  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    prod_coklat: '', sold_coklat: '',
    prod_keju: '', sold_keju: '',
    prod_piscok: '', sold_piscok: '',
    expense: '', expenseNote: ''
  });

  const PRICE_PER_ITEM = 10000;

  // --- LOGIC (AUTH & DATA) ---
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setCheckingSession(false);
    };
    checkSession();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setCheckingSession(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const fetchRecords = async () => {
    if (!session) return;
    setLoading(true);
    let { data, error } = await supabase.from('transactions').select('*').order('date', { ascending: false }).order('created_at', { ascending: false });
    if (error) console.error(error); else setRecords(data || []);
    setLoading(false);
  };

  useEffect(() => { if (session && !checkingSession) fetchRecords(); }, [session, checkingSession]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null); setCheckingSession(false);
  };

  const showToast = (msg, type = 'success') => {
    setToast({ show: true, message: msg, type });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
  };

  // --- FORMATTER HELPERS ---
  const formatRupiah = (num) => "Rp " + num.toLocaleString('id-ID');
  
  const formatTime = (isoString) => isoString ? new Date(isoString).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '-';

  // Format Baru: 4 Februari 2026
  const formatDateID = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };
  
  const filteredRecords = useMemo(() => {
    return records.filter(r => r.date && r.date >= filterDate.start && r.date <= filterDate.end);
  }, [records, filterDate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleEdit = (record) => {
    setForm({
      date: record.date,
      prod_coklat: record.prod_coklat, sold_coklat: record.sold_coklat,
      prod_keju: record.prod_keju, sold_keju: record.sold_keju,
      prod_piscok: record.prod_piscok, sold_piscok: record.sold_piscok,
      expense: record.expense, expenseNote: record.expense_note || ''
    });
    setEditingId(record.id); setActiveTab('input'); window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast("Mode Edit Aktif", "success");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus data ini?")) {
      const { error } = await supabase.from('transactions').delete().eq('id', id);
      if (error) showToast("Gagal hapus", "error"); else { showToast("Data dihapus", "success"); fetchRecords(); }
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({
      date: new Date().toISOString().split('T')[0],
      prod_coklat: '', sold_coklat: '', prod_keju: '', sold_keju: '', prod_piscok: '', sold_piscok: '', expense: '', expenseNote: ''
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const pCoklat = parseInt(form.prod_coklat) || 0; const sCoklat = parseInt(form.sold_coklat) || 0;
    const pKeju = parseInt(form.prod_keju) || 0; const sKeju = parseInt(form.sold_keju) || 0;
    const pPiscok = parseInt(form.prod_piscok) || 0; const sPiscok = parseInt(form.sold_piscok) || 0;
    const expense = parseInt(form.expense) || 0;
    const totalProd = pCoklat + pKeju + pPiscok; const totalSold = sCoklat + sKeju + sPiscok;

    if (totalProd === 0 && totalSold === 0 && expense === 0) { showToast("Data kosong!", "error"); return; }

    const recordData = {
      date: form.date, production: totalProd, sold: totalSold, expense, expense_note: form.expenseNote,
      prod_coklat: pCoklat, sold_coklat: sCoklat, prod_keju: pKeju, sold_keju: sKeju, prod_piscok: pPiscok, sold_piscok: sPiscok,
    };

    let error;
    if (editingId) {
      const { error: err } = await supabase.from('transactions').update(recordData).eq('id', editingId); error = err;
    } else {
      const { error: err } = await supabase.from('transactions').insert([recordData]); error = err;
    }

    if (error) showToast('Error: ' + error.message, "error");
    else { fetchRecords(); handleCancelEdit(); showToast(editingId ? "Data Disimpan" : "Transaksi Baru Disimpan", "success"); }
  };

  // --- FITUR DOWNLOAD CSV (KOLOM TERPISAH & FORMAT TANGGAL BARU) ---
  const downloadCSV = () => {
    const headers = [
      "Tanggal", "Jam Input", 
      "Prod. Coklat", "Prod. Keju", "Prod. Piscok",
      "Jual Coklat", "Jual Keju", "Jual Piscok",
      "Total Produksi", "Total Terjual", "Sisa Stok", 
      "Omset Kotor", "Biaya Ops", "Laba Bersih", "Ket. Biaya"
    ];

    const rows = filteredRecords.map(r => {
      const omset = r.sold * PRICE_PER_ITEM;
      const profit = omset - r.expense;
      const sisa = r.production - r.sold;

      return [
        formatDateID(r.date),
        formatTime(r.created_at),
        r.prod_coklat, r.prod_keju, r.prod_piscok,
        r.sold_coklat, r.sold_keju, r.sold_piscok,
        r.production, r.sold, sisa,
        omset, r.expense, profit, `"${r.expense_note || ''}"`
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + headers.join(";") + "\n" + rows.map(e => e.join(";")).join("\n");
    const link = document.createElement("a"); 
    link.setAttribute("href", encodeURI(csvContent)); 
    link.setAttribute("download", `Laporan_Cassava_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
    showToast("Excel berhasil didownload!", "success");
  };

  const totalIncome = filteredRecords.reduce((acc, curr) => acc + (curr.sold * PRICE_PER_ITEM), 0);
  const totalExpense = filteredRecords.reduce((acc, curr) => acc + curr.expense, 0);
  const totalSold = filteredRecords.reduce((acc, curr) => acc + curr.sold, 0);
  const currentTotalSold = (parseInt(form.sold_coklat)||0) + (parseInt(form.sold_keju)||0) + (parseInt(form.sold_piscok)||0);

  // --- RENDER ---
  if (checkingSession) return <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center"><Loader2 className="animate-spin text-emerald-600 mb-3" size={48} /><p className="text-gray-400 text-xs font-bold tracking-widest animate-pulse uppercase">Memuat System...</p></div>;
  if (!session) return <LoginPage onLoginSuccess={setSession} />;

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-800 pb-24">
      <Toast show={toast.show} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, show: false })} />

      {/* HEADER */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex justify-between items-center w-full sm:w-auto">
              <h1 className="text-lg font-black tracking-tight text-gray-900 flex items-center gap-2">
                <span className="bg-black text-white p-1.5 rounded-lg text-sm">🍠</span> Cassava.co
              </h1>
              <button onClick={handleLogout} className="sm:hidden text-gray-400 hover:text-red-600 p-2"><LogOut size={20}/></button>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto bg-gray-100/50 p-1 rounded-full border border-gray-200">
              {['input', 'report'].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} 
                  className={`flex-1 sm:flex-none px-5 py-2 rounded-full text-xs font-bold transition-all capitalize ${activeTab === tab ? 'bg-black text-white shadow-lg' : 'text-gray-500 hover:text-gray-900'}`}>
                  {tab === 'input' ? 'Input Data' : 'Laporan'}
                </button>
              ))}
              <div className="w-px h-4 bg-gray-300 mx-1"></div>
              <button onClick={() => setActiveTab('settings')} className={`p-2 rounded-full transition ${activeTab === 'settings' ? 'bg-emerald-100 text-emerald-700' : 'text-gray-400 hover:text-gray-900'}`}><Settings size={18}/></button>
              <button onClick={handleLogout} className="hidden sm:block p-2 rounded-full text-gray-400 hover:text-red-600 hover:bg-red-50 transition" title="Keluar"><LogOut size={18}/></button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-6 mt-4">
        {activeTab === 'settings' ? <SettingsPage session={session} showToast={showToast} /> : (
          <>
            {/* FILTER BAR */}
            <section className="bg-white px-5 py-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between gap-4">
               <div className="flex items-center gap-2 text-gray-900 text-sm font-bold uppercase tracking-wide"><Filter size={16} className="text-emerald-600"/> Filter Periode</div>
               <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-xl border border-gray-200 w-full md:w-auto">
                  <input type="date" value={filterDate.start} onChange={(e) => setFilterDate(prev => ({...prev, start: e.target.value}))} className="bg-transparent text-sm font-bold text-gray-900 p-1 outline-none" />
                  <ChevronRight size={16} className="text-gray-400"/>
                  <input type="date" value={filterDate.end} onChange={(e) => setFilterDate(prev => ({...prev, end: e.target.value}))} className="bg-transparent text-sm font-bold text-gray-900 p-1 outline-none" />
                  <button onClick={fetchRecords} className="bg-black text-white p-2 rounded-lg hover:bg-gray-800 transition"><RefreshCw size={14} className={loading ? "animate-spin" : ""}/></button>
               </div>
            </section>

            {/* STATS CARDS */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <CardStat title="Omset Kotor" value={formatRupiah(totalIncome)} icon={Wallet} isPositive={true} />
              <CardStat title="Pengeluaran" value={formatRupiah(totalExpense)} icon={TrendingDown} isPositive={false} />
              <CardStat title="Laba Bersih" value={formatRupiah(totalIncome - totalExpense)} icon={Wallet} isPositive={true} />
              <CardStat title="Total Terjual" value={`${totalSold} pcs`} icon={ShoppingBag} isPositive={true} />
            </section>

            {/* MAIN CONTENT AREA */}
            {activeTab === 'input' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* FORM INPUT */}
                <section className="lg:col-span-5 bg-white p-6 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 lg:sticky lg:top-28">
                  <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                     <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">{editingId ? <><Pencil size={20} className="text-blue-600"/> Edit Data</> : <><PlusCircle size={20} className="text-emerald-600"/> Input Transaksi</>}</h2>
                     {editingId && <button onClick={handleCancelEdit} className="text-xs font-bold text-red-500 hover:underline">Batal</button>}
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div><label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Tanggal</label><input required type="date" name="date" value={form.date} onChange={handleChange} className="w-full p-3 bg-gray-50 rounded-xl font-bold text-gray-900 outline-none border border-gray-200 focus:border-black transition" /></div>
                    <div className="space-y-3">
                      <ProductInput label="Ubi Coklat" nameKey="coklat" form={form} onChange={handleChange} />
                      <ProductInput label="Ubi Keju" nameKey="keju" form={form} onChange={handleChange} />
                      <ProductInput label="Piscok" nameKey="piscok" form={form} onChange={handleChange} />
                    </div>
                    <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex justify-between items-center">
                      <span className="text-xs font-bold text-emerald-800 uppercase">Estimasi Omset</span>
                      <span className="font-black text-emerald-700 text-lg">{formatRupiah(currentTotalSold * PRICE_PER_ITEM)}</span>
                    </div>
                    
                    {/* BAGIAN PENGELUARAN (UPDATE) */}
                    <div className="pt-2">
                      <label className="text-xs font-bold text-gray-500 uppercase mb-2 block ml-1">
                        Pengeluaran Operasional
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="col-span-1 relative">
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-l-lg"></div>
                          <input type="number" min="0" placeholder="Rp 0" name="expense" value={form.expense} onChange={handleChange} 
                             className="w-full pl-4 pr-2 py-3 rounded-xl bg-gray-50 border border-gray-200 font-bold text-red-600 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-200 transition" />
                        </div>
                        <div className="col-span-2 relative">
                          <input type="text" placeholder="Keterangan (Minyak, Gas...)" name="expenseNote" value={form.expenseNote} onChange={handleChange} 
                             className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium text-gray-800 outline-none focus:border-black focus:ring-1 focus:ring-gray-200 transition placeholder-gray-400" />
                        </div>
                      </div>
                    </div>

                    <button type="submit" disabled={loading} className={`w-full py-4 rounded-xl font-bold text-white shadow-xl transition transform active:scale-95 ${editingId ? 'bg-blue-600' : 'bg-black hover:bg-gray-800'}`}>{loading ? 'Menyimpan...' : (editingId ? 'Simpan Perubahan' : 'Simpan Data')}</button>
                  </form>
                </section>

                {/* RECENT HISTORY */}
                <section className="lg:col-span-7 space-y-4">
                   <h2 className="text-lg font-bold text-gray-900">Riwayat Input Terakhir</h2>
                   {filteredRecords.slice(0, 5).map((r) => (
                     <HistoryItem 
                        key={r.id} 
                        data={r} 
                        formatRupiah={formatRupiah} 
                        formatTime={formatTime} 
                        formatDateID={formatDateID} // Pass format baru
                        PRICE_PER_ITEM={PRICE_PER_ITEM} 
                        onEdit={handleEdit} 
                        onDelete={handleDelete} 
                     />
                   ))}
                   {filteredRecords.length === 0 && <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300 text-gray-400">Belum ada data periode ini.</div>}
                </section>
              </div>
            )}

            {/* REPORT TABLE */}
            {activeTab === 'report' && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden min-h-[500px]">
                <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                   <div><h2 className="font-bold text-lg text-gray-900">Laporan Detail</h2><p className="text-xs text-gray-500">Siap cetak atau download</p></div>
                   <button onClick={downloadCSV} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-emerald-200"><Download size={16} /> Download Excel</button>
                </div>
                <ReportTable 
                   data={filteredRecords} 
                   formatRupiah={formatRupiah} 
                   formatTime={formatTime} 
                   formatDateID={formatDateID} // Pass format baru
                   onEdit={handleEdit} 
                   onDelete={handleDelete} 
                   PRICE_PER_ITEM={PRICE_PER_ITEM}
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}