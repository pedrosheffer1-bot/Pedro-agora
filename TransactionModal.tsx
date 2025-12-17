import React, { useState } from 'react';
import { X, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { CATEGORIES, Transaction, TransactionType } from '../types';
import { Button } from './Button';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onSave }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState(CATEGORIES[0]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;

    onSave({
      description,
      amount: parseFloat(amount),
      type,
      category
    });
    
    // Reset and close
    setDescription('');
    setAmount('');
    setType('expense');
    setCategory(CATEGORIES[0]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-card border border-neon-blue/30 rounded-2xl shadow-[0_0_30px_rgba(0,229,255,0.15)] p-6 relative animate-slide-up">
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Nova Transação</h2>
          <button onClick={onClose} className="text-text-muted hover:text-white transition-colors">
            <X size={28} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Type Selector */}
          <div className="flex gap-4 mb-4">
            <div 
              onClick={() => setType('expense')}
              className={`flex-1 cursor-pointer p-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${type === 'expense' ? 'bg-neon-red/10 border-neon-red text-neon-red' : 'border-zinc-800 text-text-muted hover:border-zinc-700'}`}
            >
              <ArrowDownCircle size={20} />
              <span>Despesa</span>
            </div>
            <div 
              onClick={() => setType('income')}
              className={`flex-1 cursor-pointer p-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${type === 'income' ? 'bg-neon-green/10 border-neon-green text-neon-green' : 'border-zinc-800 text-text-muted hover:border-zinc-700'}`}
            >
              <ArrowUpCircle size={20} />
              <span>Receita</span>
            </div>
          </div>

          <div>
            <label className="block text-text-muted text-sm mb-2">Descrição</label>
            <input 
              type="text" 
              required
              placeholder="Ex: Supermercado"
              className="w-full bg-[#1A1A1A] border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-text-muted text-sm mb-2">Valor (R$)</label>
            <input 
              type="number" 
              required
              step="0.01"
              placeholder="0.00"
              className="w-full bg-[#1A1A1A] border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-text-muted text-sm mb-2">Categoria</label>
            <select 
              className="w-full bg-[#1A1A1A] border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <Button type="submit" fullWidth className="mt-4">
            ADICIONAR
          </Button>
        </form>
      </div>
    </div>
  );
};