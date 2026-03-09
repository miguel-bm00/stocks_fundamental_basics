import React, { useState } from 'react';
import { getCompanyData, FinancialLineItem } from '../data/mockData';
import { Info, X, TrendingUp, Link as LinkIcon, Database } from 'lucide-react';

export type StatementType = 'income' | 'balance' | 'cashflow';

interface FinancialStatementsProps {
  companyType: 'standard' | 'bank' | 'reit';
}

export const FinancialStatements: React.FC<FinancialStatementsProps> = ({ companyType }) => {
  const [activeTab, setActiveTab] = useState<StatementType>('income');
  const [selectedItem, setSelectedItem] = useState<FinancialLineItem | null>(null);

  const data = getCompanyData(companyType);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Main Dashboard Panel */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-grow transition-all duration-300">
        <div className="flex border-b border-slate-100 bg-slate-50/50 p-2 gap-2">
          <TabButton 
            active={activeTab === 'income'} 
            onClick={() => setActiveTab('income')}
            label="Income Statement"
          />
          <TabButton 
            active={activeTab === 'balance'} 
            onClick={() => setActiveTab('balance')}
            label="Balance Sheet"
          />
          <TabButton 
            active={activeTab === 'cashflow'} 
            onClick={() => setActiveTab('cashflow')}
            label="Cash Flow"
          />
        </div>

        <div className="p-6 md:p-8">
          <div className="mb-6 space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
              {activeTab === 'income' && "Cuenta de Resultados"}
              {activeTab === 'balance' && "Balance de Situación"}
              {activeTab === 'cashflow' && "Estado de Flujos de Efectivo"}
            </h2>
            <p className="text-slate-500 text-sm">
              {activeTab === 'income' && "Muestra la rentabilidad durante un periodo específico. Haz clic en cada partida para aprender más."}
              {activeTab === 'balance' && "Instantánea financiera: Lo que la empresa tiene (Activos) vs. lo que debe (Pasivos). Haz clic para detalles."}
              {activeTab === 'cashflow' && "Muestra las entradas y salidas reales de dinero efectivo a lo largo del periodo."}
            </p>
          </div>

          <div className="space-y-1">
            {activeTab === 'income' && data.incomeStatement.map((item) => (
            <StatementRow key={item.id} item={item} onClick={(i) => setSelectedItem(i)} selectedId={selectedItem?.id || null} />
          ))}
          {activeTab === 'balance' && data.balanceSheet.map((item) => (
            <StatementRow key={item.id} item={item} onClick={(i) => setSelectedItem(i)} selectedId={selectedItem?.id || null} />
          ))}
          {activeTab === 'cashflow' && data.cashFlow.map((item) => (
            <StatementRow key={item.id} item={item} onClick={(i) => setSelectedItem(i)} selectedId={selectedItem?.id || null} />
          ))}
          </div>
        </div>
      </div>

      {/* Details Side Panel (Modal equivalent for wider screens) */}
      {selectedItem && (
        <div className="w-full md:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 p-6 flex flex-col shrink-0 animate-in slide-in-from-right-8 fade-in sticky top-24 h-fit">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-lg justify-between font-bold text-slate-800 break-words pr-4">
              {selectedItem.name}
            </h3>
            <button 
              onClick={() => setSelectedItem(null)}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-6 overflow-y-auto">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm uppercase tracking-wider">
                <Info size={16} /> Definición
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedItem.definition}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm uppercase tracking-wider">
                <Database size={16} /> Ejemplo Tangible
              </div>
              <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100 text-emerald-900 text-sm leading-relaxed">
                {selectedItem.realWorldExample}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-wider">
                <LinkIcon size={16} /> Interconexión
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedItem.interconnections}
              </p>
            </div>

            {selectedItem.derivedMetrics && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-wider">
                  <TrendingUp size={16} /> Métricas Derivadas
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 text-slate-700 text-sm font-medium">
                  {selectedItem.derivedMetrics}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const TabButton = ({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) => (
  <button
    onClick={onClick}
    className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
      active 
        ? 'bg-white text-blue-600 shadow-sm border border-slate-200' 
        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100 hover:shadow-sm transparent border border-transparent'
    }`}
  >
    {label}
  </button>
);

const StatementRow: React.FC<{ 
  item: FinancialLineItem; 
  onClick: (item: FinancialLineItem) => void;
  selectedId: string | null;
}> = ({ item, onClick, selectedId }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const isSelected = selectedId === item.id;
  
  // Clases y estilos dependiendo del nivel jerárquico contable
  let rowClass = "group flex justify-between items-center px-4 md:px-6 py-3 transition-colors duration-200 ";
  let nameClass = "text-sm text-slate-700 transition-colors duration-200 group-hover:text-indigo-600";
  let valueClass = "text-sm font-medium text-slate-900 tabular-nums text-right w-1/3";
  
  if (item.isHeader) {
      // Cabeceras de Secciones (EJ: ACTIVOS)
      rowClass += "bg-slate-100 hover:bg-slate-200 cursor-default uppercase tracking-wider !py-4 rounded-md my-1";
      nameClass = "text-xs font-bold text-slate-500 flex items-center gap-2";
      valueClass = "hidden"; // Ocultamos el número si es 0 y es header puro
      
      if(item.level === 0) {
         nameClass += " text-slate-800 !text-sm";
         rowClass += " !bg-slate-200/50 mt-4 border-b border-t border-slate-300";
      }
      
  } else if (item.isTotal) {
      // Líneas de Totales (Ej: Total Activos)
      rowClass += isSelected ? "bg-indigo-50 border-l-4 border-indigo-500 cursor-pointer" : "hover:bg-slate-50 border-b border-t border-slate-200 font-semibold cursor-pointer";
      nameClass = "text-sm text-slate-900 font-bold group-hover:text-indigo-600";
      valueClass = "text-sm font-bold text-slate-900 tabular-nums text-right w-1/3";
  } else {
      // Líneas de detalle
      rowClass += isSelected ? "bg-indigo-50 border-l-4 border-indigo-500 cursor-pointer" : "hover:bg-slate-50 border-b border-slate-100 cursor-pointer";
      
      if(item.level === 2) {
         nameClass += " pl-8 opacity-80"; // Sangría extra para desgloses
      } else if (item.level === 1) {
         nameClass += " pl-4"; // Sangría normal
      }
  }

  // Prevenir click en headers puros
  const handleClick = () => {
      if(!item.isHeader) {
        onClick(item);
      }
  };

  return (
    <div 
      className={rowClass}
      onClick={handleClick}
    >
      <div className={nameClass}>
        {item.name}
      </div>
      {!item.isHeader && (
        <div className={valueClass}>
          {item.value < 0 ? (
            <span className="text-rose-600">({formatCurrency(Math.abs(item.value))})</span>
          ) : (
            <span>{formatCurrency(item.value)}</span>
          )}
        </div>
      )}
    </div>
  );
};
