import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef, useMemo } from 'react';
import { useMonthsQuery } from '../hooks/queries/useMonthsQuery';
import { useExpensesQuery } from '../hooks/queries/useExpensesQuery';
import { useInvestmentsQuery } from '../hooks/queries/useInvestmentsQuery';
import { formatShortCurrency, formatMonthLabel } from '../lib/utils';
import { Month } from '../hooks/useFinancialData';

export function History() {
  const { months } = useMonthsQuery();
  const { expenses } = useExpensesQuery();
  const { investments } = useInvestmentsQuery();

  const parentRef = useRef<HTMLDivElement>(null);

  const sortedMonths = useMemo(
    () => [...months].sort((a, b) => b.month_key.localeCompare(a.month_key)).slice(0, 12),
    [months]
  );

  const getMonthStats = (month: Month) => {
    const monthExpenses = expenses.filter((e) => e.month_id === month.id);
    const monthInvestments = investments.filter((i) => i.month_id === month.id);

    const totalExpenses = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
    const totalInvestments = monthInvestments.reduce((sum, i) => sum + i.amount, 0);
    const freeBalance = month.income - totalExpenses - totalInvestments - month.reserve_contribution;

    return {
      income: month.income,
      expenses: totalExpenses,
      investments: totalInvestments,
      reserve: month.reserve_contribution,
      free: freeBalance,
    };
  };

  const virtualizer = useVirtualizer({
    count: sortedMonths.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 72,
    overscan: 5,
  });

  return (
    <div className="space-y-4">
      <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1e2d40]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
            Evolução Financeira - últimos 12 meses
          </h3>
        </div>
        <div className="p-5">
          <p className="text-sm text-gray-500 text-center py-8">Gráficos em breve...</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1e2d40]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
              Gastos: Fixos vs Variáveis
            </h3>
          </div>
          <div className="p-5">
            <p className="text-sm text-gray-500 text-center py-8">Gráfico em breve...</p>
          </div>
        </div>

        <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1e2d40]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
              Poupança × Patrimônio Acumulado
            </h3>
          </div>
          <div className="p-5">
            <p className="text-sm text-gray-500 text-center py-8">Gráfico em breve...</p>
          </div>
        </div>
      </div>

      <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1e2d40]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Syne' }}>
            Resumo Mês a Mês
          </h3>
        </div>
        <div ref={parentRef} className="p-5 max-h-[600px] overflow-auto">
          <div
            style={{
              height: `${virtualizer.getTotalSize()}px`,
              width: '100%',
              position: 'relative',
            }}
          >
            {virtualizer.getVirtualItems().map((virtualItem) => {
              const month = sortedMonths[virtualItem.index];
              const stats = getMonthStats(month);
              const expensePercent = stats.income > 0 ? Math.min((stats.expenses / stats.income) * 100, 100) : 0;
              const barColor = stats.income > 0 && stats.expenses > stats.income * 0.8
                ? '#ff5f6d'
                : stats.expenses > stats.income * 0.6
                ? '#ffc94a'
                : '#3de8b0';

              return (
                <div
                  key={virtualItem.key}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: `${virtualItem.size}px`,
                    transform: `translateY(${virtualItem.start}px)`,
                  }}
                >
                  <div className="flex items-center gap-4 p-4 bg-[#182030] rounded-xl hover:bg-[#1e2a3a] transition-colors cursor-pointer mb-2">
                    <div className="font-bold text-sm" style={{ fontFamily: 'Syne', minWidth: '70px' }}>
                      {formatMonthLabel(month.month_key)}
                    </div>
                    <div className="flex-1 h-1.5 bg-[#1e2a3a] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${expensePercent}%`, backgroundColor: barColor }}
                      />
                    </div>
                    <div className="hidden sm:flex gap-4 text-xs font-mono">
                      <div className="text-right min-w-[70px]">
                        <div className="text-[10px] text-gray-600">Renda</div>
                        <div>{formatShortCurrency(stats.income)}</div>
                      </div>
                      <div className="text-right min-w-[70px]">
                        <div className="text-[10px] text-gray-600">Gastos</div>
                        <div className="text-[#ff5f6d]">{formatShortCurrency(stats.expenses)}</div>
                      </div>
                      <div className="text-right min-w-[70px]">
                        <div className="text-[10px] text-gray-600">Investido</div>
                        <div className="text-[#58a6ff]">{formatShortCurrency(stats.investments)}</div>
                      </div>
                      <div className="text-right min-w-[70px]">
                        <div className="text-[10px] text-gray-600">Saldo</div>
                        <div className={stats.free < 0 ? 'text-[#ff5f6d]' : stats.free < stats.income * 0.1 ? 'text-[#ffc94a]' : 'text-[#3de8b0]'}>
                          {formatShortCurrency(stats.free)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {sortedMonths.length === 0 && (
            <div className="text-center py-8 text-gray-500">Nenhum histórico disponível</div>
          )}
        </div>
      </div>
    </div>
  );
}
