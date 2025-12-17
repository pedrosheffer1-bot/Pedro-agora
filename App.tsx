import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { TransactionList } from './components/TransactionList';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { TransactionModal } from './components/TransactionModal';
import { Transaction, Tab } from './types';
import { loadTransactions, saveTransactions, clearTransactions } from './services/storageService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Initial Load
  useEffect(() => {
    const loaded = loadTransactions();
    setTransactions(loaded);
  }, []);

  // Persistence on change
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const addTransaction = (data: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: Math.random().toString(36).substring(2, 9),
      date: new Date().toISOString()
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const clearAllData = () => {
    if (window.confirm("Tem certeza? Isso apagará todos os seus registros.")) {
      clearTransactions();
      setTransactions([]);
      alert("Dados limpos com sucesso.");
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.HOME:
        return (
          <Dashboard 
            transactions={transactions} 
            onDelete={deleteTransaction} 
            onSeeAll={() => setActiveTab(Tab.HISTORY)}
          />
        );
      case Tab.HISTORY:
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Histórico</h2>
            <TransactionList 
              transactions={[...transactions].reverse()} 
              onDelete={deleteTransaction} 
            />
          </div>
        );
      case Tab.ANALYTICS:
        return <Analytics transactions={transactions} />;
      case Tab.SETTINGS:
        return <Settings transactions={transactions} onClearData={clearAllData} />;
      default:
        return null;
    }
  };

  return (
    <>
      <Layout 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onAddClick={() => setIsModalOpen(true)}
      >
        {renderContent()}
      </Layout>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={addTransaction} 
      />
    </>
  );
};

export default App;