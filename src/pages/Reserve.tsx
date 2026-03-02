import { useState, useEffect } from 'react';
import { useFinancialData } from '../hooks/useFinancialData';
import { formatCurrency } from '../lib/utils';

export function Reserve() {
  const { months, settings, updateSettings, getCurrentMonthData } = useFinancialData();

  const monthData = getCurrentMonthData();
  const income = monthData?.income || 0;

  const [currentBalance, setCurrentBalance] = useState((settings?.reserve_current_balance || 0).toString());
  const [goalMonths, setGoalMonths] = useState((settings?.reserve_goal_months || 6).toString());

  useEffect(() => {
    if (settings) {
      setCurrentBalance(settings.reserve_current_balance.toString());
      setGoalMonths(settings.reserve_goal_months.toString());
    }
  }, [settings]);

  const lastMonths = months.slice(0, 3);
  const avgExpenses = lastMonths.length > 0
    ? lastMonths.reduce((sum, m) => sum + (m.income * 0.7), 0) / lastMonths.length
    : income * 0.7;

  const goal = avgExpenses * parseInt(goalMonths);
  const balance = parseFloat(currentBalance) || 0;
  const percentage = goal > 0 ? Math.min((balance / goal) * 100, 100) : 0;

  const monthlyContribution = monthData?.reserve_contribution || 0;
  const monthsRemaining = monthlyContribution > 0 && balance < goal
    ? Math.ceil((goal - balance) / monthlyContribution)
    : 0;

  const handleBalanceChange = (value: string) => {
    setCurrentBalance(value);
    updateSettings({ reserve_current_balance: parseFloat(value) || 0 });
  };

  const handleGoalChange = (value: string) => {
    setGoalMonths(value);
    updateSettings({ reserve_goal_months: parseInt(value) || 6 });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <div className="bg-gradient-to-br from-[#111820] to-[#182030] border border-[#1e2d40] rounded-2xl p-8 text-center mb-4">
            <div className="text-[10px] font-mono uppercase tracking-wider text-gray-600 mb-3">
              Reserva de Emergência
            </div>
            <div className="text-4xl font-bold text-[#3de8b0] mb-2" style={{ fontFamily: 'Syne', letterSpacing: '-0.04em' }}>
              {formatCurrency(balance)}
            </div>
            <div className="text-sm text-gray-400 mb-4">
              Meta: {formatCurrency(goal)} ({goalMonths}× gastos médios mensais)
            </div>
            <div className="h-3 bg-[#1e2a3a] rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-[#3de8b0] to-[#00c4e0] transition-all duration-700 rounded-full"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="flex justify-between text-xs font-mono text-gray-600">
              <span>{Math.round(percentage)}% concluído</span>
              <span>
                {percentage >= 100 ? '🎉 Meta atingida!' : monthsRemaining > 0 ? `${monthsRemaining} meses restantes` : '—'}
              </span>
            </div>
          </div>

          <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#1e2d40]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
                Configurar Reserva
              </h3>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                  Saldo atual da reserva (R$)
                </label>
                <input
                  type="number"
                  value={currentBalance}
                  onChange={(e) => handleBalanceChange(e.target.value)}
                  placeholder="0,00"
                  className="w-full bg-[#182030] border border-[#243548] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3de8b0]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                  Meses de segurança desejados
                </label>
                <select
                  value={goalMonths}
                  onChange={(e) => handleGoalChange(e.target.value)}
                  className="w-full bg-[#182030] border border-[#243548] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3de8b0]"
                >
                  <option value="3">3 meses (básico)</option>
                  <option value="6">6 meses (recomendado)</option>
                  <option value="12">12 meses (conservador)</option>
                </select>
              </div>
              <div className="text-xs text-gray-500 mt-3">
                {monthsRemaining > 0 ? (
                  <>No ritmo atual, meta em <strong>{monthsRemaining} meses</strong> ({formatCurrency(monthlyContribution)}/mês).</>
                ) : percentage >= 100 ? (
                  'Reserva completa! Considere redirecionar aportes para investimentos.'
                ) : (
                  'Defina uma contribuição mensal na página Dashboard para calcular o prazo.'
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#1e2d40]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
                Análise
              </h3>
            </div>
            <div className="p-5 space-y-2">
              {balance <= 0 ? (
                <div className="flex gap-3 p-3 rounded-xl border bg-[#ff5f6d]/10 border-[#ff5f6d]/20">
                  <div className="w-2 h-2 rounded-full bg-[#ff5f6d] mt-1.5 flex-shrink-0" style={{ boxShadow: '0 0 6px #ff5f6d' }} />
                  <p className="text-sm">Sem reserva ainda. Comece agora guardando no mínimo 10% da renda mensalmente.</p>
                </div>
              ) : percentage < 25 ? (
                <div className="flex gap-3 p-3 rounded-xl border bg-[#ff5f6d]/10 border-[#ff5f6d]/20">
                  <div className="w-2 h-2 rounded-full bg-[#ff5f6d] mt-1.5 flex-shrink-0" style={{ boxShadow: '0 0 6px #ff5f6d' }} />
                  <p className="text-sm">Reserva crítica ({Math.round(percentage)}%). Um imprevisto pode comprometer seriamente suas finanças.</p>
                </div>
              ) : percentage < 50 ? (
                <div className="flex gap-3 p-3 rounded-xl border bg-[#ffc94a]/10 border-[#ffc94a]/20">
                  <div className="w-2 h-2 rounded-full bg-[#ffc94a] mt-1.5 flex-shrink-0" style={{ boxShadow: '0 0 6px #ffc94a' }} />
                  <p className="text-sm">Em construção: {Math.round(percentage)}% da meta. Continue o ritmo consistente.</p>
                </div>
              ) : percentage < 100 ? (
                <div className="flex gap-3 p-3 rounded-xl border bg-[#58a6ff]/10 border-[#58a6ff]/20">
                  <div className="w-2 h-2 rounded-full bg-[#58a6ff] mt-1.5 flex-shrink-0" style={{ boxShadow: '0 0 6px #58a6ff' }} />
                  <p className="text-sm">Boa evolução! {Math.round(percentage)}% concluído. Continue até cobrir {goalMonths} meses de segurança.</p>
                </div>
              ) : (
                <div className="flex gap-3 p-3 rounded-xl border bg-[#3de8b0]/10 border-[#3de8b0]/20">
                  <div className="w-2 h-2 rounded-full bg-[#3de8b0] mt-1.5 flex-shrink-0" style={{ boxShadow: '0 0 6px #3de8b0' }} />
                  <p className="text-sm">Parabéns! Reserva completa: {formatCurrency(balance)}. Considere investir os aportes extras.</p>
                </div>
              )}

              {income > 0 && monthlyContribution < (income * (settings?.reserve_pct || 20)) / 100 * 0.5 && (
                <div className="flex gap-3 p-3 rounded-xl border bg-[#ffc94a]/10 border-[#ffc94a]/20">
                  <div className="w-2 h-2 rounded-full bg-[#ffc94a] mt-1.5 flex-shrink-0" style={{ boxShadow: '0 0 6px #ffc94a' }} />
                  <p className="text-sm">
                    Contribuição mensal ({formatCurrency(monthlyContribution)}) abaixo da obrigação ({formatCurrency((income * (settings?.reserve_pct || 20)) / 100)}). Ajuste no Dashboard.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#1e2d40]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
                Contribuições por mês
              </h3>
            </div>
            <div className="p-5">
              <p className="text-sm text-gray-500 text-center py-8">Gráfico em breve...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
