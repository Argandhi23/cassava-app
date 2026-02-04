import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';

const ReportTable = ({ data, formatRupiah, formatTime, formatDateID, onEdit, onDelete, PRICE_PER_ITEM }) => {
  if (!data || data.length === 0) {
    return <div className="p-10 text-center text-gray-400 text-sm">Tidak ada data laporan.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-black text-white text-xs uppercase tracking-wider">
            <th className="p-4 rounded-tl-xl">Tanggal</th>
            <th className="p-4 text-center">Prod</th>
            <th className="p-4 text-center">Jual</th>
            <th className="p-4 text-center bg-gray-900">Sisa</th> {/* Kolom Sisa */}
            <th className="p-4">Omset</th>
            <th className="p-4">Biaya</th>
            <th className="p-4">Profit</th>
            <th className="p-4 rounded-tr-xl text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="text-xs sm:text-sm text-gray-700">
          {data.map((item, idx) => {
            const omset = item.sold * PRICE_PER_ITEM;
            const profit = omset - item.expense;
            const sisa = item.production - item.sold;

            return (
              <tr key={item.id} className={`border-b border-gray-100 hover:bg-emerald-50/30 transition ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                <td className="p-4">
                  {/* Format Tanggal Indonesia */}
                  <div className="font-bold text-gray-900 whitespace-nowrap">{formatDateID(item.date)}</div>
                  <div className="text-[10px] text-gray-400">{formatTime(item.created_at)}</div>
                </td>
                <td className="p-4 text-center font-medium">
                  <span className="bg-gray-200 py-1 px-2 rounded-md text-[10px]">{item.production}</span>
                </td>
                <td className="p-4 text-center font-bold text-gray-900">
                  {item.sold}
                </td>
                {/* Kolom Sisa */}
                <td className="p-4 text-center font-bold">
                   <span className={`py-1 px-2 rounded-md text-[10px] ${sisa > 0 ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400'}`}>
                     {sisa}
                   </span>
                </td>
                <td className="p-4 font-medium text-gray-600">{formatRupiah(omset)}</td>
                <td className="p-4 text-red-500 font-medium">
                  {item.expense > 0 ? formatRupiah(item.expense) : '-'}
                  {item.expense_note && <div className="text-[10px] text-gray-400 italic truncate max-w-[80px]">{item.expense_note}</div>}
                </td>
                <td className="p-4 font-black text-emerald-600">{formatRupiah(profit)}</td>
                <td className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button onClick={() => onEdit(item)} className="p-1.5 hover:bg-black hover:text-white rounded-lg transition text-gray-400"><Pencil size={14}/></button>
                    <button onClick={() => onDelete(item.id)} className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-lg transition text-gray-300"><Trash2 size={14}/></button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};


export default ReportTable; 