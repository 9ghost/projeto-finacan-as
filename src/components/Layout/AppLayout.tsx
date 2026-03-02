import { Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { MonthSelector } from '../MonthSelector';
import { useUIStore } from '../../stores/uiStore';
import { useMonthsQuery } from '../../hooks/queries/useMonthsQuery';
import { useExpensesQuery } from '../../hooks/queries/useExpensesQuery';
import { useInvestmentsQuery } from '../../hooks/queries/useInvestmentsQuery';
import { useSettingsQuery } from '../../hooks/queries/useSettingsQuery';
import { getNextMonthKey, getCurrentMonthKey } from '../../lib/utils';
import { LoadingScreen } from '../LoadingScreen';

export function AppLayout() {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const {
    months,
    isLoading: monthsLoading,
    createMonth,
  } = useMonthsQuery();

  const { isLoading: expensesLoading } = useExpensesQuery();
  const { isLoading: investmentsLoading } = useInvestmentsQuery();
  const { isLoading: settingsLoading } = useSettingsQuery();

  const [currentMonth, setCurrentMonth] = useState<string>('');

  const isLoading = monthsLoading || expensesLoading || investmentsLoading || settingsLoading;

  useEffect(() => {
    const initializeMonth = async () => {
      if (monthsLoading) return;

      if (months.length > 0) {
        setCurrentMonth(months[0].month_key);
      } else {
        const monthKey = getCurrentMonthKey();
        await createMonth(monthKey);
        setCurrentMonth(monthKey);
      }
    };

    initializeMonth();
  }, [months, monthsLoading]);

  if (isLoading || !currentMonth) {
    return <LoadingScreen />;
  }

  const handleAddMonth = async () => {
    const lastMonth = months[0]?.month_key || currentMonth;
    const nextMonth = getNextMonthKey(lastMonth);
    await createMonth(nextMonth);
    setCurrentMonth(nextMonth);
  };

  const handleExport = () => {
    const data = {
      months,
      exported_at: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financaviva_${currentMonth}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen bg-[#080b10]">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col lg:ml-[220px]">
        <Topbar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onExport={handleExport}
        />

        {months.length > 0 && (
          <MonthSelector
            currentMonth={currentMonth}
            availableMonths={months.map((m) => m.month_key).sort().reverse()}
            onMonthChange={setCurrentMonth}
            onAddMonth={handleAddMonth}
          />
        )}

        <div className="flex-1 p-6">
          <Outlet context={{ currentMonth }} />
        </div>
      </div>
    </div>
  );
}
