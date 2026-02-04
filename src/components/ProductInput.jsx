import React from 'react';

const ProductInput = ({ label, nameKey, form, onChange }) => (
  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
    <p className="text-xs font-bold text-gray-700 uppercase mb-2">{label}</p>
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="text-[10px] text-gray-500 block mb-1">Produksi</label>
        <input 
          type="number" min="0" placeholder="0" 
          name={`prod_${nameKey}`} 
          value={form[`prod_${nameKey}`]} 
          onChange={onChange}
          className="w-full p-2 text-sm border rounded focus:ring-1 focus:ring-yellow-400 outline-none bg-white" 
        />
      </div>
      <div>
        <label className="text-[10px] text-gray-500 block mb-1">Terjual</label>
        <input 
          type="number" min="0" placeholder="0" 
          name={`sold_${nameKey}`} 
          value={form[`sold_${nameKey}`]} 
          onChange={onChange}
          className="w-full p-2 text-sm border rounded focus:ring-1 focus:ring-green-400 outline-none bg-white" 
        />
      </div>
    </div>
  </div>
);

export default ProductInput;