import React from 'react';
import { Transaction } from '../types';
import { TransactionList } from './TransactionList';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onSeeAll: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ transactions, onDelete, onSeeAll }) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const total = income - expense;

  const formatCurrency = (val: number) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="animate-fade-in space-y-8">
      {/* Balance Card */}
      <section className="bg-card border border-neon-blue/50 rounded-2xl p-6 text-center shadow-[0_0_20px_rgba(0,229,255,0.15)]">
        <span className="text-text-muted text-sm uppercase tracking-wider">Saldo Atual</span>
        <h1 className={`text-4xl font-bold my-4 ${total >= 0 ? 'text-white' : 'text-neon-red'} drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]`}>
          {formatCurrency(total)}
        </h1>
        
        <div className="flex justify-around mt-6 pt-4 border-t border-zinc-800">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1 text-neon-green text-sm">
              <ArrowUp size={16} />
              <span>Entradas</span>
            </div>
            <span className="text-lg font-semibold">{formatCurrency(income)}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1 text-neon-red text-sm">
              <ArrowDown size={16} />
              <span>Saídas</span>
            </div>
            <span className="text-lg font-semibold">{formatCurrency(expense)}</span>
          </div>
        </div>
      </section>

      {/* Recent Transactions */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-bold">Recentes</h3>
          <button onClick={onSeeAll} className="text-neon-blue text-sm font-bold hover:underline">
            Ver tudo
          </button>
        </div>
        <TransactionList 
          transactions={[...transactions].reverse()} 
          limit={3} 
          onDelete={onDelete} 
        />
      </section>
    </div>
  );
};