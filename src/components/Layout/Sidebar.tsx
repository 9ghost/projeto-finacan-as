import { Home, Receipt, TrendingUp, Shield, BarChart3 } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPage = location.pathname.split('/')[1] || 'dashboard';
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'lancamentos', label: 'Lançamentos', icon: Receipt },
    { id: 'investimentos', label: 'Investimentos', icon: TrendingUp },
    { id: 'reserva', label: 'Reserva de Emergência', icon: Shield },
    { id: 'historico', label: 'Histórico', icon: BarChart3 },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 bottom-0 w-[220px] bg-[#0d1117] border-r border-[#1e2d40]
          flex flex-col z-50 transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6 border-b border-[#1e2d40]">
          <div className="font-bold text-xl mb-1" style={{ fontFamily: 'Syne', letterSpacing: '-0.03em' }}>
            Finança<span className="text-[#3de8b0]">Viva</span>
          </div>
          <div className="text-[10px] text-gray-600" style={{ fontFamily: 'JetBrains Mono', letterSpacing: '0.05em' }}>
            PRO · CONTROLE FINANCEIRO
          </div>
        </div>

        <nav className="flex-1 py-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  navigate(`/${item.id}`);
                  onClose();
                }}
                className={`
                  w-full flex items-center gap-3 px-5 py-3 text-sm font-medium
                  border-l-2 transition-all
                  ${
                    isActive
                      ? 'bg-[#3de8b0]/10 text-[#3de8b0] border-[#3de8b0]'
                      : 'text-gray-400 hover:text-white hover:bg-[#111820] border-transparent'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
