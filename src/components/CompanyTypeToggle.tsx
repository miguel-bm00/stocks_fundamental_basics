import React from 'react';
import { Building2, Landmark, Briefcase } from 'lucide-react';

interface CompanyTypeToggleProps {
  selected: 'standard' | 'bank' | 'reit';
  onChange: (type: 'standard' | 'bank' | 'reit') => void;
}

export const CompanyTypeToggle: React.FC<CompanyTypeToggleProps> = ({ selected, onChange }) => {
  return (
    <div className="inline-flex bg-slate-100/80 p-1.5 rounded-xl shadow-inner border border-slate-200 backdrop-blur-sm">
      <button
        onClick={() => onChange('standard')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          selected === 'standard' 
            ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/50' 
            : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/50'
        }`}
      >
        <Briefcase size={16} /> Estándar
      </button>
      <button
        onClick={() => onChange('bank')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          selected === 'bank' 
            ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/50' 
            : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/50'
        }`}
      >
        <Landmark size={16} /> Banco
      </button>
      <button
        onClick={() => onChange('reit')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          selected === 'reit' 
            ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/50' 
            : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/50'
        }`}
      >
        <Building2 size={16} /> REIT
      </button>
    </div>
  );
};
