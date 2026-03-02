import { Menu, LogOut, Download } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface TopbarProps {
  onMenuClick: () => void;
  onExport?: () => void;
}

const titles: Record<string, string> = {
  dashboard: 'Dashboard',
  lancamentos: 'Lançamentos',
  investimentos: 'Investimentos',
  reserva: 'Reserva de Emergência',
  historico: 'Histórico',
};

export function Topbar({ onMenuClick, onExport }: TopbarProps) {
  const { signOut } = useAuth();
  const location = useLocation();
  const currentPage = location.pathname.split('/')[1] || 'dashboard';
  const title = titles[currentPage] || 'FinançaViva';

  return (
    <div className="bg-[#0d1117] border-b border-[#1e2d40] px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-[#111820] border border-[#243548] hover:bg-[#182030] transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-base font-bold" style={{ fontFamily: 'Syne', letterSpacing: '-0.02em' }}>
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {onExport && (
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#182030] text-white border border-[#243548] hover:bg-[#1e2a3a] transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Exportar</span>
          </button>
        )}

        <button
          onClick={signOut}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#ff5f6d]/10 text-[#ff5f6d] border border-[#ff5f6d]/20 hover:bg-[#ff5f6d]/20 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Sair</span>
        </button>
      </div>
    </div>
  );
}
