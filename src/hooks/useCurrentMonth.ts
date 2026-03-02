import { useOutletContext } from 'react-router-dom';

interface OutletContext {
  currentMonth: string;
}

export function useCurrentMonth() {
  const context = useOutletContext<OutletContext>();
  return context.currentMonth;
}
