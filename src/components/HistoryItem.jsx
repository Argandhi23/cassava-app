import React from 'react';
import { Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const HistoryItem = ({ data, formatRupiah, formatTime, formatDateID, PRICE_PER_ITEM, onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const totalOmset = data.sold * PRICE_PER_ITEM;
  const profit = totalOmset - data.expense;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition hover:shadow-md">
      {/* Header Item */}
      <div 
        onClick={() => setIsOpen(!isOpen)} 
        className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-4">
          <div className="bg-gray-100 text-gray-600 font-bold text-xs px-3 py-2 rounded-lg text-center min-w-[60px]">
            <span className="block text-[10px] text-gray-400 uppercase">Pukul</span>
            {formatTime(data.created_at)}
          </div>
          <div>
            {/* Format Tanggal Indonesia */}
            <p className="font-bold text-gray-900 text-sm">{formatDateID(data.date)}</p>
            <p className="text-xs text-emerald-600 font-bold mt-0.5">+{formatRupiah(profit)} <span className="text-gray-400 font-normal">Profit</span></p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-gray-400 uppercase font-bold">Terjual</p>
            <p className="text-sm font-black text-gray-900">{data.sold} <span className="text-[10px] text-gray-400 font-normal">pcs</span></p>
          </div>
          {isOpen ? <ChevronUp size={18} className="text-emerald-500"/> : <ChevronDown size={18} className="text-gray-300"/>}
        </div>
      </div>

      {/* Detail Item (Dropdown) */}
      {isOpen && (
        <div className="bg-gray-50 px-4 py-4 border-t border-gray-100 text-xs">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="space-y-1">
              <p className="text-gray-400 uppercase font-bold text-[10px]">Produksi</p>
              <ul className="text-gray-600 space-y-1">
                <li className="flex justify-between"><span>Coklat:</span> <b>{data.prod_coklat}</b></li>
                <li className="flex justify-between"><span>Keju:</span> <b>{data.prod_keju}</b></li>
                <li className="flex justify-between"><span>Piscok:</span> <b>{data.prod_piscok}</b></li>
              </ul>
            </div>
            <div className="space-y-1">
              <p className="text-gray-400 uppercase font-bold text-[10px]">Terjual</p>
              <ul className="text-gray-800 space-y-1">
                <li className="flex justify-between"><span>Coklat:</span> <b>{data.sold_coklat}</b></li>
                <li className="flex justify-between"><span>Keju:</span> <b>{data.sold_keju}</b></li>
                <li className="flex justify-between"><span>Piscok:</span> <b>{data.sold_piscok}</b></li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white p-3 rounded-xl border border-gray-200 mb-4 flex justify-between items-center">
             <span className="text-red-500 font-bold">Biaya: {formatRupiah(data.expense)}</span>
             <span className="text-gray-400 italic max-w-[150px] truncate">{data.expense_note || "-"}</span>
          </div>

          <div className="flex gap-2">
            <button onClick={(e) => { e.stopPropagation(); onEdit(data); }} className="flex-1 bg-black text-white py-2 rounded-lg font-bold hover:bg-gray-800 flex justify-center gap-2 items-center"><Pencil size={14}/> Edit</button>
            <button onClick={(e) => { e.stopPropagation(); onDelete(data.id); }} className="px-4 bg-white border border-red-200 text-red-500 py-2 rounded-lg font-bold hover:bg-red-50"><Trash2 size={14}/></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryItem;