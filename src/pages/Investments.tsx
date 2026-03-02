import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useFinancialData } from '../hooks/useFinancialData';
import { Modal } from '../components/Modal';
import { StatCard } from '../components/Dashboard/StatCard';
import { formatCurrency } from '../lib/utils';
import { INVESTMENT_TYPES } from '../lib/constants';

export function Investments() {
  const {
    months,
    investments,
    getCurrentMonthData,
    getMonthInvestments,
    addInvestment,
    deleteInvestment,
  } = useFinancialData();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const monthData = getCurrentMonthData();
  const monthInvestments = monthData ? getMonthInvestments(monthData.id) : [];
  const income = monthData?.income || 0;

  const totalMonth = monthInvestments.reduce((sum, i) => sum + i.amount, 0);
  const totalAllTime = investments.reduce((sum, i) => sum + i.amount, 0);
  const monthsWithInvestments = new Set(investments.map((i) => i.month_id)).size;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!monthData) return;

    const formData = new FormData(e.currentTarget);
    const data = {
      month_id: monthData.id,
      type: formData.get('type') as string,
      name: formData.get('name') as string,
      amount: parseFloat(formData.get('amount') as string),
      return_rate: parseFloat(formData.get('return_rate') as string) || null,
    };

    await addInvestment(data);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Deseja remover este aporte?')) {
      await deleteInvestment(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold" style={{ fontFamily: 'Syne' }}>Portfólio de Investimentos</h2>
          <p className="text-xs text-gray-500 mt-1">Registre aportes e acompanhe a evolução patrimonial</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#3de8b0] text-[#081810] font-semibold rounded-lg hover:bg-[#2ecfa0] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Aporte
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Aportado (mês)"
          value={formatCurrency(totalMonth)}
          subtitle={income > 0 ? `${Math.round((totalMonth / income) * 100)}% da renda` : '—'}
          color="#58a6ff"
          valueColor="text-[#58a6ff]"
        />
        <StatCard
          label="Patrimônio Total"
          value={formatCurrency(totalAllTime)}
          subtitle="todos os meses"
          color="#b57bee"
          valueColor="text-[#b57bee]"
        />
        <StatCard
          label="Meta mensal"
          value={formatCurrency((income * 10) / 100)}
          subtitle={totalMonth >= (income * 10) / 100 ? '✓ Atingido!' : `${Math.round((totalMonth / ((income * 10) / 100)) * 100)}% da meta`}
          color="#3de8b0"
        />
        <StatCard
          label="Meses aportando"
          value={monthsWithInvestments.toString()}
          subtitle="consistência é tudo"
          color="#ffc94a"
          valueColor="text-[#ffc94a]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1e2d40]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
              Aportes deste mês
            </h3>
          </div>
          <div className="p-5 space-y-3 max-h-[400px] overflow-y-auto">
            {monthInvestments.length === 0 ? (
              <div className="text-center py-8 text-gray-500">Nenhum aporte registrado</div>
            ) : (
              monthInvestments.map((inv) => {
                const type = INVESTMENT_TYPES.find((t) => t.key === inv.type);
                return (
                  <div key={inv.id} className="flex items-center gap-3 p-3 bg-[#182030] rounded-lg">
                    <span className="text-lg">{type?.label.split(' ')[0] || '◦'}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{inv.name}</div>
                      <div className="text-xs text-gray-500">
                        {type?.label || inv.type}
                        {inv.return_rate && ` · ${inv.return_rate}% a.a.`}
                      </div>
                    </div>
                    <div className="text-sm font-mono font-semibold text-[#58a6ff]">{formatCurrency(inv.amount)}</div>
                    <button
                      onClick={() => handleDelete(inv.id)}
                      className="p-1.5 rounded-lg bg-[#ff5f6d]/10 text-[#ff5f6d] hover:bg-[#ff5f6d]/20 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1e2d40]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
              Alocação por tipo
            </h3>
          </div>
          <div className="p-5">
            <p className="text-sm text-gray-500 text-center py-8">Gráfico em breve...</p>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Registrar Aporte"
        footer={
          <>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-[#182030] text-white border border-[#243548] rounded-lg hover:bg-[#1e2a3a] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="investment-form"
              className="px-4 py-2 bg-[#3de8b0] text-[#081810] font-semibold rounded-lg hover:bg-[#2ecfa0] transition-colors"
            >
              Registrar
            </button>
          </>
        }
      >
        <form id="investment-form" onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Tipo</label>
              <select
                name="type"
                defaultValue="renda_fixa"
                className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
              >
                {INVESTMENT_TYPES.map((type) => (
                  <option key={type.key} value={type.key}>{type.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Valor (R$)</label>
              <input
                type="number"
                name="amount"
                step="0.01"
                placeholder="0,00"
                required
                className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Nome / Ticker / Descrição</label>
            <input
              type="text"
              name="name"
              placeholder="Ex: Tesouro Selic 2029, PETR4, HGLG11..."
              required
              className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
            />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Rentabilidade esperada (% a.a. — opcional)</label>
            <input
              type="number"
              name="return_rate"
              step="0.1"
              placeholder="Ex: 12.5"
              className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
