import React from 'react';

const CardStat = ({ title, value, icon: Icon, color }) => (
  <div className={`bg-white p-4 rounded-xl shadow-sm border-l-4 ${color} flex items-center justify-between`}>
    <div>
      <p className="text-gray-500 text-xs uppercase font-bold tracking-wider">{title}</p>
      <p className="text-xl font-bold text-gray-800">{value}</p>
    </div>
    <div className={`p-3 rounded-full ${color.replace('border-', 'bg-').replace('500', '100')}`}>
      <Icon size={24} className={color.replace('border-', 'text-')} />
    </div>
  </div>
);

export default CardStat;