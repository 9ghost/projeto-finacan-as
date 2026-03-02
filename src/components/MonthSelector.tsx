import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

interface MonthSelectorProps {
  currentMonth: string;
  availableMonths: string[];
  onMonthChange: (month: string) => void;
  onAddMonth: () => void;
}

export function MonthSelector({
  currentMonth,
  availableMonths,
  onMonthChange,
  onAddMonth,
}: MonthSelectorProps) {
  const currentIndex = availableMonths.indexOf(currentMonth);
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < availableMonths.length - 1;

  const handlePrev = () => {
    if (canGoPrev) {
      onMonthChange(availableMonths[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (canGoNext) {
      onMonthChange(availableMonths[currentIndex + 1]);
    }
  };

  const formatMonth = (monthKey: string) => {
    const [year, month] = monthKey.split('-');
    const monthNames = [
      'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
      'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
    ];
    return `${monthNames[parseInt(month) - 1]}/${year.slice(2)}`;
  };

  return (
    <div className="flex items-center gap-2 px-4 py-3 bg-[#0d1117] border-b border-[#1e2d40]">
      <button
        onClick={handlePrev}
        disabled={!canGoPrev}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#111820] border border-[#243548] hover:bg-[#182030] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <select
        value={currentMonth}
        onChange={(e) => onMonthChange(e.target.value)}
        className="flex-1 bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm font-medium text-white focus:outline-none focus:border-[#3de8b0] transition-colors"
        style={{ fontFamily: 'Instrument Sans' }}
      >
        {availableMonths.map((month) => (
          <option key={month} value={month}>
            {formatMonth(month)} {month === availableMonths[availableMonths.length - 1] ? '(atual)' : ''}
          </option>
        ))}
      </select>

      <button
        onClick={handleNext}
        disabled={!canGoNext}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#111820] border border-[#243548] hover:bg-[#182030] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      <button
        onClick={onAddMonth}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#3de8b0] text-[#081810] hover:bg-[#2ecfa0] transition-colors"
        title="Criar próximo mês"
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  );
}
