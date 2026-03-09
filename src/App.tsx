import { useState } from 'react';
import { Layout } from './components/Layout';
import { FinancialStatements } from './components/FinancialStatements';
import { CompanyTypeToggle } from './components/CompanyTypeToggle';
import { DCFCalculator } from './components/DCFCalculator';
import { FinBotWidget } from './components/FinBotWidget';

export type CompanyType = 'standard' | 'bank' | 'reit';

function App() {
  const [companyType, setCompanyType] = useState<CompanyType>('standard');

  return (
    <Layout>
      <div className="flex flex-col gap-8 pb-32 relative">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Interactivo</h1>
            <p className="text-slate-500 mt-1">Explora los estados financieros y su impacto en la valoración.</p>
          </div>
          <CompanyTypeToggle selected={companyType} onChange={setCompanyType} />
        </header>

        <FinancialStatements companyType={companyType} />
        
        {companyType === 'standard' && (
          <DCFCalculator initialFcf={25000} />
        )}
      </div>
      <FinBotWidget />
    </Layout>
  );
}

export default App;
