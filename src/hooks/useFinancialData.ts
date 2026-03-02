import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export interface Month {
  id: string;
  month_key: string;
  income: number;
  reserve_contribution: number;
}

export interface Expense {
  id: string;
  month_id: string;
  date: string;
  amount: number;
  description: string;
  category: string;
  subcategory: string | null;
  is_fixed: boolean;
  note: string | null;
}

export interface Investment {
  id: string;
  month_id: string;
  type: string;
  name: string;
  amount: number;
  return_rate: number | null;
}

export interface Settings {
  id: string;
  reserve_pct: number;
  invest_goal_pct: number;
  reserve_goal_months: number;
  reserve_current_balance: number;
}

export function useFinancialData() {
  const { user } = useAuth();
  const [months, setMonths] = useState<Month[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState<string>('');

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const [monthsRes, expensesRes, investmentsRes, settingsRes] = await Promise.all([
        supabase.from('months').select('*').eq('user_id', user.id).order('month_key', { ascending: false }),
        supabase.from('expenses').select('*').eq('user_id', user.id).order('date', { ascending: false }),
        supabase.from('investments').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('settings').select('*').eq('user_id', user.id).maybeSingle(),
      ]);

      if (monthsRes.data) setMonths(monthsRes.data);
      if (expensesRes.data) setExpenses(expensesRes.data);
      if (investmentsRes.data) setInvestments(investmentsRes.data);
      if (settingsRes.data) setSettings(settingsRes.data);

      if (monthsRes.data && monthsRes.data.length > 0) {
        setCurrentMonth(monthsRes.data[0].month_key);
      } else {
        const now = new Date();
        const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        await createMonth(monthKey);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const createMonth = async (monthKey: string) => {
    if (!user) return null;

    const { data, error } = await supabase
      .from('months')
      .insert([{ user_id: user.id, month_key: monthKey }])
      .select()
      .single();

    if (!error && data) {
      setMonths((prev) => [data, ...prev]);
      setCurrentMonth(monthKey);
      return data;
    }
    return null;
  };

  const updateMonthIncome = async (monthId: string, income: number) => {
    const { error } = await supabase
      .from('months')
      .update({ income, updated_at: new Date().toISOString() })
      .eq('id', monthId);

    if (!error) {
      setMonths((prev) =>
        prev.map((m) => (m.id === monthId ? { ...m, income } : m))
      );
    }
  };

  const updateMonthReserve = async (monthId: string, reserve: number) => {
    const { error } = await supabase
      .from('months')
      .update({ reserve_contribution: reserve, updated_at: new Date().toISOString() })
      .eq('id', monthId);

    if (!error) {
      setMonths((prev) =>
        prev.map((m) => (m.id === monthId ? { ...m, reserve_contribution: reserve } : m))
      );
    }
  };

  const addExpense = async (expense: Omit<Expense, 'id'>) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('expenses')
      .insert([{ ...expense, user_id: user.id }])
      .select()
      .single();

    if (!error && data) {
      setExpenses((prev) => [data, ...prev]);
    }
  };

  const updateExpense = async (id: string, updates: Partial<Expense>) => {
    const { error } = await supabase
      .from('expenses')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (!error) {
      setExpenses((prev) =>
        prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
      );
    }
  };

  const deleteExpense = async (id: string) => {
    const { error } = await supabase.from('expenses').delete().eq('id', id);

    if (!error) {
      setExpenses((prev) => prev.filter((e) => e.id !== id));
    }
  };

  const addInvestment = async (investment: Omit<Investment, 'id'>) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('investments')
      .insert([{ ...investment, user_id: user.id }])
      .select()
      .single();

    if (!error && data) {
      setInvestments((prev) => [data, ...prev]);
    }
  };

  const deleteInvestment = async (id: string) => {
    const { error } = await supabase.from('investments').delete().eq('id', id);

    if (!error) {
      setInvestments((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const updateSettings = async (updates: Partial<Settings>) => {
    if (!user || !settings) return;

    const { error } = await supabase
      .from('settings')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('user_id', user.id);

    if (!error) {
      setSettings((prev) => (prev ? { ...prev, ...updates } : null));
    }
  };

  const getCurrentMonthData = () => {
    return months.find((m) => m.month_key === currentMonth);
  };

  const getMonthExpenses = (monthId: string) => {
    return expenses.filter((e) => e.month_id === monthId);
  };

  const getMonthInvestments = (monthId: string) => {
    return investments.filter((i) => i.month_id === monthId);
  };

  return {
    months,
    expenses,
    investments,
    settings,
    loading,
    currentMonth,
    setCurrentMonth,
    createMonth,
    updateMonthIncome,
    updateMonthReserve,
    addExpense,
    updateExpense,
    deleteExpense,
    addInvestment,
    deleteInvestment,
    updateSettings,
    getCurrentMonthData,
    getMonthExpenses,
    getMonthInvestments,
    loadData,
  };
}
