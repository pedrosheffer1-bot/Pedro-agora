import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Transaction } from '../types';

interface AnalyticsProps {
  transactions: Transaction[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ transactions }) => {
  const expenses = transactions.filter(t => t.type === 'expense');

  // Group by category
  const dataMap = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.keys(dataMap).map(key => ({
    name: key,
    value: dataMap[key]
  })).sort((a, b) => b.value - a.value);

  const COLORS = ['#00E5FF', '#BC13FE', '#00FF9D', '#FF2A6D', '#FFF700', '#FF9F1C', '#FFFFFF', '#5E5E5E'];

  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-text-muted animate-fade-in">
        <p>Não há dados de despesas para análise.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6">Análise de Gastos</h2>
      
      <div className="bg-card border border-neon-blue/30 rounded-2xl p-4 h-[400px] shadow-[0_0_15px_rgba(0,229,255,0.1)] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              contentStyle={{ backgroundColor: '#0D0D0D', borderColor: '#333', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8 space-y-3">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between p-3 bg-[#111] rounded-lg">
             <div className="flex items-center gap-3">
               <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
               <span>{item.name}</span>
             </div>
             <span className="font-mono">{item.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
          </div>
        ))}
      </div>
    </div>
  );
};