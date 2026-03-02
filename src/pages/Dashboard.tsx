import { useState } from 'react';
import { useFinancialData } from '../hooks/useFinancialData';
import { StatCard } from '../components/Dashboard/StatCard';
import { AlertCard } from '../components/Dashboard/AlertCard';
import { formatCurrency } from '../lib/utils';
import { CATEGORIES } from '../lib/constants';

export function Dashboard() {
  const {
    months,
    expenses,
    investments,
    settings,
    currentMonth,
    getCurrentMonthData,
    getMonthExpenses,
    getMonthInvestments,
    updateMonthIncome,
    updateMonthReserve,
  } = useFinancialData();

  const monthData = getCurrentMonthData();
  const monthExpenses = monthData ? getMonthExpenses(monthData.id) : [];
  const monthInvestments = monthData ? getMonthInvestments(monthData.id) : [];

  const income = monthData?.income || 0;
  const totalExpenses = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalInvestments = monthInvestments.reduce((sum, i) => sum + i.amount, 0);
  const reserveContribution = monthData?.reserve_contribution || 0;
  const freeBalance = income - totalExpenses - totalInvestments - reserveContribution;

  const reservePct = settings?.reserve_pct || 20;
  const investPct = settings?.invest_goal_pct || 10;
  const reserveTarget = (income * reservePct) / 100;
  const investTarget = (income * investPct) / 100;

  const [incomeInput, setIncomeInput] = useState(income.toString());
  const [reserveInput, setReserveInput] = useState(reserveContribution.toString());

  const handleIncomeChange = (value: string) => {
    setIncomeInput(value);
    const numValue = parseFloat(value) || 0;
    if (monthData) {
      updateMonthIncome(monthData.id, numValue);
    }
  };

  const handleReserveChange = (value: string) => {
    setReserveInput(value);
    const numValue = parseFloat(value) || 0;
    if (monthData) {
      updateMonthReserve(monthData.id, numValue);
    }
  };

  const generateAlerts = () => {
    const alerts: Array<{ type: 'danger' | 'warning' | 'success' | 'info'; message: string }> = [];

    if (income <= 0) {
      alerts.push({
        type: 'info',
        message: 'Informe sua renda mensal para ativar as análises personalizadas.',
      });
      return alerts;
    }

    if (freeBalance < 0) {
      alerts.push({
        type: 'danger',
        message: `<strong>DÉFICIT de ${formatCurrency(Math.abs(freeBalance))}!</strong> Você gasta mais do que ganha. Reduza gastos imediatamente.`,
      });
    } else if (freeBalance < income * 0.05) {
      alerts.push({
        type: 'danger',
        message: `Margem perigosa: apenas ${formatCurrency(freeBalance)} livres (${Math.round((freeBalance / income) * 100)}%). Qualquer imprevisto coloca as finanças no vermelho.`,
      });
    }

    if (reserveContribution < reserveTarget * 0.5) {
      alerts.push({
        type: 'danger',
        message: `Reserva mensal insuficiente: ${formatCurrency(reserveContribution)} de ${formatCurrency(reserveTarget)} (obrigação: ${reservePct}%). Ajuste em "Reserva de Emergência".`,
      });
    } else if (reserveContribution < reserveTarget) {
      alerts.push({
        type: 'warning',
        message: `Reserva parcial: ${formatCurrency(reserveContribution)} de ${formatCurrency(reserveTarget)} necessários. Faltam ${formatCurrency(reserveTarget - reserveContribution)}.`,
      });
    } else {
      alerts.push({
        type: 'success',
        message: `Reserva mensal cumprida: ${formatCurrency(reserveContribution)} reservados ✓`,
      });
    }

    if (totalInvestments < investTarget * 0.5) {
      alerts.push({
        type: 'warning',
        message: `Investimento abaixo da meta: ${formatCurrency(totalInvestments)} de ${formatCurrency(investTarget)} (${investPct}% da renda). Invista para construir patrimônio.`,
      });
    } else if (totalInvestments >= investTarget) {
      alerts.push({
        type: 'success',
        message: `Meta de investimento atingida: ${formatCurrency(totalInvestments)} (${Math.round((totalInvestments / income) * 100)}% da renda) ✓`,
      });
    }

    const categoryTotals: Record<string, number> = {};
    monthExpenses.forEach((e) => {
      categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
    });

    CATEGORIES.forEach((cat) => {
      const total = categoryTotals[cat.key] || 0;
      if (!total) return;
      const pct = total / income;
      if (pct > cat.maxPct * 1.35) {
        alerts.push({
          type: 'danger',
          message: `<strong>${cat.label}</strong>: ${formatCurrency(total)} = ${Math.round(pct * 100)}% da renda (limite ${Math.round(cat.maxPct * 100)}%). Excessivo.`,
        });
      } else if (pct > cat.maxPct) {
        alerts.push({
          type: 'warning',
          message: `<strong>${cat.label}</strong>: ${formatCurrency(total)} = ${Math.round(pct * 100)}% da renda (limite ${Math.round(cat.maxPct * 100)}%). Levemente acima.`,
        });
      }
    });

    if (alerts.length === 0) {
      alerts.push({
        type: 'success',
        message: 'Tudo em ordem! Suas finanças estão dentro dos limites recomendados. 🎉',
      });
    }

    return alerts;
  };

  const alerts = generateAlerts();

  return (
    <div className="space-y-4">
      <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl p-5 flex flex-wrap gap-6">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2" style={{ fontFamily: 'JetBrains Mono' }}>
            Renda Mensal
          </label>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-[#3de8b0]" style={{ fontFamily: 'Syne' }}>R$</span>
            <input
              type="number"
              value={incomeInput}
              onChange={(e) => handleIncomeChange(e.target.value)}
              placeholder="0"
              className="flex-1 bg-transparent border-none text-2xl font-bold text-white focus:outline-none"
              style={{ fontFamily: 'Syne' }}
            />
          </div>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2" style={{ fontFamily: 'JetBrains Mono' }}>
            Reserva obrigatória
          </label>
          <div className="text-xs text-gray-500 mb-1">
            {reservePct}% = <span className="text-[#3de8b0] font-semibold">{formatCurrency(reserveTarget)}</span>
          </div>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2" style={{ fontFamily: 'JetBrains Mono' }}>
            Contribuição para reserva
          </label>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-[#3de8b0]" style={{ fontFamily: 'Syne' }}>R$</span>
            <input
              type="number"
              value={reserveInput}
              onChange={(e) => handleReserveChange(e.target.value)}
              placeholder="0"
              className="flex-1 bg-transparent border-none text-lg font-bold text-white focus:outline-none"
              style={{ fontFamily: 'Syne' }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Total Gastos"
          value={formatCurrency(totalExpenses)}
          subtitle={income > 0 ? `${Math.round((totalExpenses / income) * 100)}% da renda` : '—'}
          color="#ff5f6d"
          valueColor={income > 0 && totalExpenses > income * 0.8 ? 'text-[#ff5f6d]' : totalExpenses > income * 0.6 ? 'text-[#ffc94a]' : ''}
        />
        <StatCard
          label="Saldo Livre"
          value={income > 0 ? formatCurrency(freeBalance) : '—'}
          subtitle={income > 0 ? `${Math.round(Math.max((freeBalance / income) * 100, 0))}% disponível` : 'informe sua renda'}
          color="#3de8b0"
          valueColor={freeBalance < 0 ? 'text-[#ff5f6d]' : freeBalance < income * 0.1 ? 'text-[#ffc94a]' : 'text-[#3de8b0]'}
        />
        <StatCard
          label="Investido este mês"
          value={formatCurrency(totalInvestments)}
          subtitle={income > 0 ? `${Math.round((totalInvestments / income) * 100)}% da renda` : '—'}
          color="#58a6ff"
          valueColor="text-[#58a6ff]"
        />
        <StatCard
          label="Reserva Acumulada"
          value={formatCurrency(settings?.reserve_current_balance || 0)}
          subtitle="patrimônio de segurança"
          color="#b57bee"
          valueColor="text-[#b57bee]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <AlertCard alerts={alerts} />
        </div>
        <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4" style={{ fontFamily: 'Syne' }}>
            Distribuição
          </h3>
          <p className="text-sm text-gray-500">Gráfico em breve...</p>
        </div>
      </div>

      <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1e2d40]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
            Últimos Lançamentos
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1e2d40]">
                <th className="text-left px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Data</th>
                <th className="text-left px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Descrição</th>
                <th className="text-left px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Categoria</th>
                <th className="text-right px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Valor</th>
              </tr>
            </thead>
            <tbody>
              {monthExpenses.slice(0, 8).map((expense) => {
                const category = CATEGORIES.find((c) => c.key === expense.category);
                return (
                  <tr key={expense.id} className="border-b border-[#1e2d40] hover:bg-[#182030] transition-colors">
                    <td className="px-4 py-3 text-xs text-gray-500 font-mono">{expense.date}</td>
                    <td className="px-4 py-3 text-sm">{expense.description}</td>
                    <td className="px-4 py-3 text-sm">{category?.label || expense.category}</td>
                    <td className="px-4 py-3 text-right text-sm font-mono text-[#ff5f6d]">{formatCurrency(expense.amount)}</td>
                  </tr>
                );
              })}
              {monthExpenses.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                    Nenhum lançamento neste mês
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
