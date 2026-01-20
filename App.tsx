
import React, { useState, useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { PeriodType, CalculationInput, CalculationResult } from './types';
import { InputGroup } from './components/InputGroup';

const COLORS = ['#6366f1', '#ec4899'];

const App: React.FC = () => {
  const [input, setInput] = useState<CalculationInput>({
    initialAmount: 1000,
    monthlyContribution: 200,
    interestRate: 1,
    period: 12,
    periodType: PeriodType.MONTHLY,
    rateType: PeriodType.MONTHLY
  });

  const calculation = useMemo<CalculationResult>(() => {
    const { initialAmount, monthlyContribution, interestRate, period, periodType, rateType } = input;
    
    let monthlyRate = 0;
    if (rateType === PeriodType.YEARLY) {
      monthlyRate = Math.pow(1 + (interestRate / 100), 1 / 12) - 1;
    } else if (rateType === PeriodType.DAILY) {
      monthlyRate = Math.pow(1 + (interestRate / 100), 30) - 1;
    } else {
      monthlyRate = interestRate / 100;
    }

    let totalMonths = period;
    if (periodType === PeriodType.YEARLY) totalMonths = period * 12;
    if (periodType === PeriodType.DAILY) totalMonths = period / 30;

    const data = [];
    let currentTotal = initialAmount;
    let currentInvested = initialAmount;

    data.push({ period: 0, total: currentTotal, invested: currentInvested, interest: 0 });

    const steps = Math.max(1, Math.ceil(totalMonths));
    for (let i = 1; i <= steps; i++) {
      currentTotal = currentTotal * (1 + monthlyRate) + monthlyContribution;
      currentInvested += monthlyContribution;
      
      data.push({
        period: i,
        total: Math.round(currentTotal),
        invested: Math.round(currentInvested),
        interest: Math.round(currentTotal - currentInvested)
      });
    }

    return {
      totalInvested: currentInvested,
      totalInterest: currentTotal - currentInvested,
      finalAmount: currentTotal,
      chartData: data
    };
  }, [input]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { 
      style: 'currency', 
      currency: 'BRL',
      maximumFractionDigits: 0 
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col pb-10">
      {/* Status Bar / Header Area */}
      <header className="px-6 pt-8 pb-6 flex flex-col items-center gap-2">
        <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-2">
          <span className="text-2xl font-black text-white">F</span>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          <span className="gradient-text">Minhas Finanças</span>
        </h1>
        <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
          <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-widest">Premium Calc</span>
        </div>
      </header>

      <main className="px-4 flex flex-col gap-6 max-w-lg mx-auto w-full">
        
        {/* Main Result Card - High Impact for Mobile */}
        <div className="gradient-bg rounded-[2.5rem] p-8 shadow-2xl shadow-indigo-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          <p className="text-white/70 text-sm font-bold uppercase tracking-widest mb-1 text-center">Montante Final Estimado</p>
          <h2 className="text-4xl font-black text-white text-center break-words">
            {formatCurrency(calculation.finalAmount)}
          </h2>
          <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-white/60 text-[10px] uppercase font-bold">Investido</p>
              <p className="text-white font-bold">{formatCurrency(calculation.totalInvested)}</p>
            </div>
            <div className="text-center">
              <p className="text-white/60 text-[10px] uppercase font-bold">Juros</p>
              <p className="text-white font-bold">{formatCurrency(calculation.totalInterest)}</p>
            </div>
          </div>
        </div>

        {/* Action Center - Inputs */}
        <div className="glass rounded-[2rem] p-6 flex flex-col gap-5">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1">Configurações</h3>
          
          <InputGroup 
            label="Quanto você tem hoje?" 
            value={input.initialAmount} 
            prefix="R$"
            onChange={(val) => setInput({...input, initialAmount: val})} 
          />
          
          <InputGroup 
            label="Aporte Mensal" 
            value={input.monthlyContribution} 
            prefix="R$"
            onChange={(val) => setInput({...input, monthlyContribution: val})} 
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Taxa (%)</label>
              <input
                type="number"
                inputMode="decimal"
                value={input.interestRate}
                onChange={(e) => setInput({...input, interestRate: Number(e.target.value)})}
                className="bg-slate-800/40 border border-slate-700/50 rounded-2xl py-4 px-4 text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Frequência</label>
              <select 
                className="bg-slate-800/40 border border-slate-700/50 rounded-2xl py-4 px-4 text-white font-bold appearance-none focus:outline-none"
                value={input.rateType}
                onChange={(e) => setInput({...input, rateType: e.target.value as PeriodType})}
              >
                <option value={PeriodType.DAILY}>Diário</option>
                <option value={PeriodType.MONTHLY}>Mensal</option>
                <option value={PeriodType.YEARLY}>Anual</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Prazo</label>
              <input
                type="number"
                inputMode="numeric"
                value={input.period}
                onChange={(e) => setInput({...input, period: Number(e.target.value)})}
                className="bg-slate-800/40 border border-slate-700/50 rounded-2xl py-4 px-4 text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Unidade</label>
              <select 
                className="bg-slate-800/40 border border-slate-700/50 rounded-2xl py-4 px-4 text-white font-bold appearance-none focus:outline-none"
                value={input.periodType}
                onChange={(e) => setInput({...input, periodType: e.target.value as PeriodType})}
              >
                <option value={PeriodType.DAILY}>Dias</option>
                <option value={PeriodType.MONTHLY}>Meses</option>
                <option value={PeriodType.YEARLY}>Anos</option>
              </select>
            </div>
          </div>
        </div>

        {/* Visualization Card */}
        <div className="glass rounded-[2rem] p-6">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1 mb-6 text-center">Gráfico de Crescimento</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={calculation.chartData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="period" hide />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '16px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                  labelStyle={{ display: 'none' }}
                  formatter={(val: number) => [formatCurrency(val), 'Total']}
                />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#6366f1" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorTotal)" 
                  animationDuration={1000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex justify-center mt-8">
            <div className="h-40 w-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Investido', value: calculation.totalInvested },
                      { name: 'Juros', value: calculation.totalInterest }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    <Cell fill="#6366f1" stroke="none" />
                    <Cell fill="#ec4899" stroke="none" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <span className="text-[10px] uppercase font-bold text-slate-400">Investido</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-500" />
              <span className="text-[10px] uppercase font-bold text-slate-400">Juros</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-slate-600">
        <p className="text-[10px] uppercase font-bold tracking-widest">© 2024 Finanças Inteligentes</p>
        <p className="text-[9px] mt-1 opacity-50 italic">Construindo liberdade um aporte por vez.</p>
      </footer>
    </div>
  );
};

export default App;
