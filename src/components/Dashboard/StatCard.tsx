interface StatCardProps {
  label: string;
  value: string;
  subtitle: string;
  color: string;
  valueColor?: string;
}

export function StatCard({ label, value, subtitle, color, valueColor }: StatCardProps) {
  return (
    <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl p-5 relative overflow-hidden">
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-70"
        style={{ backgroundColor: color }}
      />
      <div
        className="text-[10px] text-gray-600 uppercase tracking-widest mb-2"
        style={{ fontFamily: 'JetBrains Mono' }}
      >
        {label}
      </div>
      <div
        className={`text-2xl font-bold mb-1 ${valueColor || ''}`}
        style={{ fontFamily: 'Syne', letterSpacing: '-0.03em' }}
      >
        {value}
      </div>
      <div className="text-[10px] text-gray-600" style={{ fontFamily: 'JetBrains Mono' }}>
        {subtitle}
      </div>
    </div>
  );
}
