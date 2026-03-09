import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calculator, Info } from 'lucide-react';

interface DCFCalculatorProps {
  initialFcf?: number;
}

export const DCFCalculator: React.FC<DCFCalculatorProps> = ({ initialFcf = 1000 }) => {
  const [actualEv, setActualEv] = useState<number>(30000);
  const [fcfLtm, setFcfLtm] = useState<number>(initialFcf);
  const [wacc, setWacc] = useState<number>(10);
  const [growthRate, setGrowthRate] = useState<number>(3);
  const [terminalGrowth, setTerminalGrowth] = useState<number>(2);

  const projectionYears = 5;

  // Cáculo interactivo de la valoración
  const valuationData = useMemo(() => {
    let currentFcf = fcfLtm;
    let presentValueSum = 0;
    const chartData = [];

    // 1. Proyectar FCFs explícitos y descontarlos al Present Value (PV)
    for (let year = 1; year <= projectionYears; year++) {
      currentFcf = currentFcf * (1 + growthRate / 100);
      const discountFactor = Math.pow(1 + wacc / 100, year);
      const pvFcf = currentFcf / discountFactor;
      presentValueSum += pvFcf;

      chartData.push({
        year: `Año ${year}`,
        fcf: Math.round(currentFcf),
        pv: Math.round(pvFcf),
      });
    }

    // 2. Terminal Value (Gordon Growth Model)
    // TV = FCF_año5 * (1 + g) / (WACC - g)
    const nextYearFcf = currentFcf * (1 + terminalGrowth / 100);
    const terminalValue = nextYearFcf / ((wacc / 100) - (terminalGrowth / 100));
    
    // Descontar el Terminal Value al presente
    const pvTerminalValue = terminalValue / Math.pow(1 + wacc / 100, projectionYears);

    // 3. EV Fair (Suma de PV FCFs + PV Terminal Value)
    const evFair = presentValueSum + pvTerminalValue;

    // 4. Margen de Seguridad
    const marginOfSafety = (evFair - actualEv) / evFair * 100;

    // 5. TIR Esperada a 5 años (Aproximación asumiendo compra a Actual EV y venta a EV Fair + flujos)
    // Formula simple de CAGR o TIR simplificada: ( (EV_Fair_Year_5) / EV_Actual ) ^ (1/5) - 1
    // Para ser justos, el EV_Fair_Year_5 es el Terminal Value sin descontar + Efectivo acumulado de los 5 años
    let fcfSum = 0;
    let tempFcf = fcfLtm;
    for (let year = 1; year <= projectionYears; year++) {
        tempFcf = tempFcf * (1 + growthRate / 100);
        fcfSum += tempFcf;
    }
    const futureValue = terminalValue + fcfSum; // Valor en el año 5
    // TIR = (VF / VA)^(1/n) - 1
    const tir = (Math.pow(futureValue / actualEv, 1 / projectionYears) - 1) * 100;

    let marginColor = 'text-indigo-600 bg-indigo-50';
    let marginBorder = 'border-indigo-200';
    if (marginOfSafety > 15) {
        marginColor = 'text-emerald-700 bg-emerald-50';
        marginBorder = 'border-emerald-200';
    } else if (marginOfSafety >= -5 && marginOfSafety <= 15) {
        marginColor = 'text-amber-700 bg-amber-50';
        marginBorder = 'border-amber-200';
    } else if (marginOfSafety < -5) {
        marginColor = 'text-rose-700 bg-rose-50';
        marginBorder = 'border-rose-200';
    }

    return {
      chartData,
      evFair,
      pvFcfTotal: presentValueSum,
      pvTerminalValue,
      marginOfSafety,
      tir,
      marginColor,
      marginBorder
    };
  }, [actualEv, fcfLtm, wacc, growthRate, terminalGrowth]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="border-b border-slate-100 bg-slate-50 p-6 flex items-center gap-3">
        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
          <Calculator size={20} />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-800 tracking-tight">Módulo de Valoración DCF</h2>
          <p className="text-sm text-slate-500">Discounted Cash Flow: Cuánto vale la empresa hoy basándonos en su futuro.</p>
        </div>
      </div>

      <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-8">
        
        {/* Controles Laterales */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          <div className="space-y-4 bg-slate-50 p-5 rounded-xl border border-slate-200">
            
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">EV Actual</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">$</span>
                  <input 
                    type="number" 
                    value={actualEv}
                    onChange={(e) => setActualEv(Number(e.target.value) || 0)}
                    className="w-full pl-7 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">FCF LTM</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">$</span>
                  <input 
                    type="number" 
                    value={fcfLtm}
                    onChange={(e) => setFcfLtm(Number(e.target.value) || 0)}
                    className="w-full pl-7 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <div className="flex justify-between mb-1">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                  WACC (Descuento) <Info size={14} className="text-slate-400" />
                </label>
                <span className="text-sm font-bold text-slate-900">{wacc}%</span>
              </div>
              <input 
                type="range" min="5" max="20" step="0.5" 
                value={wacc} onChange={(e) => setWacc(parseFloat(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm font-medium text-slate-700">Crecimiento FCF (Años 1-5)</label>
                <span className="text-sm font-bold text-slate-900">{growthRate}%</span>
              </div>
              <input 
                type="range" min="-10" max="30" step="1" 
                value={growthRate} onChange={(e) => setGrowthRate(parseFloat(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm font-medium text-slate-700">Crecimiento Terminal</label>
                <span className="text-sm font-bold text-slate-900">{terminalGrowth}%</span>
              </div>
              <input 
                type="range" min="0" max="5" step="0.5" 
                value={terminalGrowth} onChange={(e) => setTerminalGrowth(parseFloat(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          <div className={`rounded-xl p-5 border shadow-sm flex flex-col gap-3 ${valuationData.marginColor} ${valuationData.marginBorder}`}>
            
            <div className="flex justify-between items-end border-b pb-3 border-current/20">
               <div>
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">EV Fair (Valor Justo)</p>
                  <div className="text-2xl font-bold tracking-tight">
                    {formatCurrency(valuationData.evFair)}
                  </div>
               </div>
               <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">Margen Seg.</p>
                  <div className="text-lg font-bold">
                    {valuationData.marginOfSafety.toFixed(1)}%
                  </div>
               </div>
            </div>

            <div className="flex justify-between items-center pt-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider opacity-80">TIR Esperada (5y)</p>
              </div>
              <div className="text-3xl font-black font-mono">
                {valuationData.tir.toFixed(1)}% <span className="text-sm font-normal opacity-80">/ yr</span>
              </div>
            </div>

          </div>
        </div>

        {/* Gráfico Principal */}
        <div className="w-full lg:w-2/3 h-[400px]">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 px-2">Proyección de Flujos de Efectivo vs. Valor Presente</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={valuationData.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `$${value}`} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                formatter={(value: number) => [formatCurrency(value), undefined]}
              />
              <Line 
                type="monotone" dataKey="fcf" name="FCF Proyectado" 
                stroke="#6366f1" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} 
              />
              <Line 
                type="monotone" dataKey="pv" name="Valor Presente (Descontado)" 
                stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};
