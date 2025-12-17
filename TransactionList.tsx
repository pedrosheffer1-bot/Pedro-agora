import React from 'react';
import { Transaction } from '../types';
import { Trash2 } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  limit?: number;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete, limit }) => {
  const displayList = limit ? transactions.slice(0, limit) : transactions;

  if (transactions.length === 0) {
    return (
      <div className="text-center py-10 text-text-muted">
        <p>Nenhuma transação registrada.</p>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="space-y-3">
      {displayList.map((t) => (
        <div 
          key={t.id} 
          className="flex items-center justify-between p-4 bg-card rounded-xl border-l-4 border-l-transparent transition-all hover:bg-zinc-900"
          style={{ borderLeftColor: t.type === 'income' ? '#00FF9D' : '#FF2A6D' }}
        >
          <div className="flex flex-col">
            <span className="font-semibold text-white">{t.description}</span>
            <span className="text-xs text-text-muted mt-1">{t.category} • {formatDate(t.date)}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className={`font-bold ${t.type === 'income' ? 'text-neon-green' : 'text-neon-red'}`}>
              {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
            </span>
            <button 
              onClick={() => onDelete(t.id)}
              className="text-zinc-600 hover:text-neon-red transition-colors"
              aria-label="Deletar transação"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};