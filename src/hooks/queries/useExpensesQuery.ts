import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Expense } from '../useFinancialData';

export function useExpensesQuery() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['expenses', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });

      if (error) throw error;
      return data as Expense[];
    },
    enabled: !!user,
  });

  const addExpenseMutation = useMutation({
    mutationFn: async (expense: Omit<Expense, 'id'>) => {
      if (!user) throw new Error('User not authenticated');
      const { data, error } = await supabase
        .from('expenses')
        .insert([{ ...expense, user_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      return data as Expense;
    },
    onMutate: async (newExpense) => {
      await queryClient.cancelQueries({ queryKey: ['expenses', user?.id] });
      const previousExpenses = queryClient.getQueryData<Expense[]>(['expenses', user?.id]);

      const optimisticExpense = {
        ...newExpense,
        id: `temp-${Date.now()}`,
      } as Expense;

      queryClient.setQueryData<Expense[]>(['expenses', user?.id], (old) =>
        [optimisticExpense, ...(old || [])]
      );

      return { previousExpenses };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousExpenses) {
        queryClient.setQueryData(['expenses', user?.id], context.previousExpenses);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', user?.id] });
    },
  });

  const updateExpenseMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Expense> }) => {
      const { error } = await supabase
        .from('expenses')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
    },
    onMutate: async ({ id, updates }) => {
      await queryClient.cancelQueries({ queryKey: ['expenses', user?.id] });
      const previousExpenses = queryClient.getQueryData<Expense[]>(['expenses', user?.id]);

      queryClient.setQueryData<Expense[]>(['expenses', user?.id], (old) =>
        old?.map((e) => (e.id === id ? { ...e, ...updates } : e))
      );

      return { previousExpenses };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousExpenses) {
        queryClient.setQueryData(['expenses', user?.id], context.previousExpenses);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', user?.id] });
    },
  });

  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('expenses').delete().eq('id', id);
      if (error) throw error;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['expenses', user?.id] });
      const previousExpenses = queryClient.getQueryData<Expense[]>(['expenses', user?.id]);

      queryClient.setQueryData<Expense[]>(['expenses', user?.id], (old) =>
        old?.filter((e) => e.id !== id)
      );

      return { previousExpenses };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousExpenses) {
        queryClient.setQueryData(['expenses', user?.id], context.previousExpenses);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', user?.id] });
    },
  });

  return {
    expenses: query.data || [],
    isLoading: query.isLoading,
    addExpense: addExpenseMutation.mutateAsync,
    updateExpense: updateExpenseMutation.mutateAsync,
    deleteExpense: deleteExpenseMutation.mutateAsync,
  };
}
