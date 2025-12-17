import React from 'react';
import { FileText, Trash2, ShieldCheck } from 'lucide-react';
import { Button } from './Button';
import { Transaction } from '../types';
import jsPDF from 'jspdf';

interface SettingsProps {
  transactions: Transaction[];
  onClearData: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ transactions, onClearData }) => {

  const handleExportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(0, 0, 0); // Black for PDF
    doc.text("Relatório Other Eyes", 105, 20, { align: "center" });
    
    doc.setFontSize(12);
    doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')}`, 105, 30, { align: "center" });

    let y = 50;
    doc.setFontSize(10);
    doc.text("DATA | TIPO | CAT | DESCRIÇÃO | VALOR", 14, y);
    doc.line(14, y + 2, 196, y + 2);
    y += 10;

    transactions.forEach((t) => {
        const date = new Date(t.date).toLocaleDateString('pt-BR');
        const type = t.type.toUpperCase();
        const amount = t.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        
        // Simple text line approach for robustness without heavy table plugins
        const line = `${date} | ${type} | ${t.category} | ${t.description} | ${amount}`;
        
        doc.text(line, 14, y);
        y += 7;

        if (y > 280) {
            doc.addPage();
            y = 20;
        }
    });

    doc.save("other-eyes-relatorio.pdf");
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6">Configurações</h2>
      
      <div className="space-y-4">
        <Button onClick={handleExportPDF} variant="outline" fullWidth className="justify-center">
          <FileText size={20} />
          Exportar Relatório (PDF)
        </Button>

        <Button onClick={onClearData} variant="danger" fullWidth className="justify-center">
          <Trash2 size={20} />
          Limpar Todos os Dados
        </Button>
      </div>

      <div className="mt-12 text-center">
        <div className="flex justify-center mb-2 text-neon-green">
           <ShieldCheck size={32} />
        </div>
        <p className="text-sm text-text-muted">Versão 2.0.0 (React Native Feel)</p>
        <p className="text-xs text-zinc-700 mt-2">Dados salvos localmente no seu dispositivo.</p>
      </div>
    </div>
  );
};