import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Auth } from './components/Auth';
import { Sidebar } from './components/Layout/Sidebar';
import { Topbar } from './components/Layout/Topbar';
import { MonthSelector } from './components/MonthSelector';
import { Dashboard } from './pages/Dashboard';
import { Expenses } from './pages/Expenses';
import { Investments } from './pages/Investments';
import { Reserve } from './pages/Reserve';
import { History } from './pages/History';
import { useFinancialData } from './hooks/useFinancialData';
import { getNextMonthKey } from './lib/utils';

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const {
    months,
    currentMonth,
    setCurrentMonth,
    createMonth,
    loading: dataLoading,
  } = useFinancialData();

  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (authLoading || (user && dataLoading)) {
    return (
      <div className="min-h-screen bg-[#080b10] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3de8b0] mx-auto mb-4" />
          <p className="text-gray-500">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  const handleAddMonth = async () => {
    const lastMonth = months[0]?.month_key || currentMonth;
    const nextMonth = getNextMonthKey(lastMonth);
    await createMonth(nextMonth);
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

  const titles: Record<string, string> = {
    dashboard: 'Dashboard',
    lancamentos: 'Lançamentos',
    investimentos: 'Investimentos',
    reserva: 'Reserva de Emergência',
    historico: 'Histórico',
  };

  return (
    <div className="flex min-h-screen bg-[#080b10]">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col lg:ml-[220px]">
        <Topbar
          title={titles[currentPage]}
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
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'lancamentos' && <Expenses />}
          {currentPage === 'investimentos' && <Investments />}
          {currentPage === 'reserva' && <Reserve />}
          {currentPage === 'historico' && <History />}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
