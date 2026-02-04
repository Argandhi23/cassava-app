import React from 'react';

const CardStat = ({ title, value, icon: Icon, isPositive }) => (
  <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition duration-300 group">
    <div className="flex justify-between items-start mb-3">
      <div className={`p-3 rounded-xl ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-50 text-gray-800'}`}>
        <Icon size={20} />
      </div>
    </div>
    <div>
      <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-1">{title}</p>
      <p className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight truncate group-hover:text-emerald-600 transition-colors">
        {value}
      </p>
    </div>
  </div>
);
export default CardStat;