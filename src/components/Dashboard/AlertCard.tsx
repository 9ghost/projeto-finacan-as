import { AlertCircle, CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface AlertItemProps {
  type: 'danger' | 'warning' | 'success' | 'info';
  message: string;
}

export function AlertCard({ alerts }: { alerts: AlertItemProps[] }) {
  const getAlertConfig = (type: AlertItemProps['type']) => {
    switch (type) {
      case 'danger':
        return {
          bg: 'bg-[#ff5f6d]/10',
          border: 'border-[#ff5f6d]/20',
          icon: AlertCircle,
          iconColor: 'text-[#ff5f6d]',
        };
      case 'warning':
        return {
          bg: 'bg-[#ffc94a]/10',
          border: 'border-[#ffc94a]/20',
          icon: AlertTriangle,
          iconColor: 'text-[#ffc94a]',
        };
      case 'success':
        return {
          bg: 'bg-[#3de8b0]/10',
          border: 'border-[#3de8b0]/20',
          icon: CheckCircle,
          iconColor: 'text-[#3de8b0]',
        };
      case 'info':
        return {
          bg: 'bg-[#58a6ff]/10',
          border: 'border-[#58a6ff]/20',
          icon: Info,
          iconColor: 'text-[#58a6ff]',
        };
    }
  };

  return (
    <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-[#1e2d40] flex items-center justify-between">
        <h3
          className="text-xs font-bold uppercase tracking-wider text-gray-500"
          style={{ fontFamily: 'Syne' }}
        >
          ⚡ Análise Inteligente
        </h3>
        <span
          className="text-[10px] text-gray-600"
          style={{ fontFamily: 'JetBrains Mono' }}
        >
          {alerts.length} análise(s)
        </span>
      </div>
      <div className="p-5 max-h-[260px] overflow-y-auto space-y-2">
        {alerts.map((alert, index) => {
          const config = getAlertConfig(alert.type);
          const Icon = config.icon;

          return (
            <div
              key={index}
              className={`flex gap-3 p-3 rounded-xl border ${config.bg} ${config.border} animate-fadeIn`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${config.iconColor}`} />
              <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: alert.message }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
