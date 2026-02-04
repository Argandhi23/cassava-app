import React from 'react';

const ProductInput = ({ label, nameKey, form, onChange }) => (
  <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 hover:border-emerald-400 transition group">
    <label className="text-xs font-bold text-gray-500 uppercase block mb-2 group-hover:text-emerald-600 transition">{label}</label>
    <div className="flex gap-3">
      <div className="relative w-full">
         <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 rounded-l-lg"></div>
         <input type="number" min="0" placeholder="0" inputMode="numeric" name={`prod_${nameKey}`} value={form[`prod_${nameKey}`]} onChange={onChange} 
           className="w-full pl-4 pr-2 py-2.5 bg-white rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-center font-bold text-gray-900 placeholder-gray-300 text-sm transition outline-none" />
         <span className="absolute right-2 top-3 text-[9px] text-gray-400 font-bold uppercase pointer-events-none">Prod</span>
      </div>
      <div className="relative w-full">
         <div className="absolute left-0 top-0 bottom-0 w-1 bg-black rounded-l-lg"></div>
         <input type="number" min="0" placeholder="0" inputMode="numeric" name={`sold_${nameKey}`} value={form[`sold_${nameKey}`]} onChange={onChange} 
           className="w-full pl-4 pr-2 py-2.5 bg-white rounded-lg border border-gray-200 focus:ring-2 focus:ring-gray-800/20 focus:border-black text-center font-bold text-gray-900 placeholder-gray-300 text-sm transition outline-none" />
         <span className="absolute right-2 top-3 text-[9px] text-gray-400 font-bold uppercase pointer-events-none">Jual</span>
      </div>
    </div>
  </div>
);
export default ProductInput;