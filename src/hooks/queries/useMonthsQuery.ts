import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Month } from '../useFinancialData';

export function useMonthsQuery() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['months', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from('months')
        .select('*')
        .eq('user_id', user.id)
        .order('month_key', { ascending: false });

      if (error) throw error;
      return data as Month[];
    },
    enabled: !!user,
  });

  const createMonthMutation = useMutation({
    mutationFn: async (monthKey: string) => {
      if (!user) throw new Error('User not authenticated');
      const { data, error } = await supabase
        .from('months')
        .insert([{ user_id: user.id, month_key: monthKey }])
        .select()
        .single();

      if (error) throw error;
      return data as Month;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['months', user?.id] });
    },
  });

  const updateMonthIncomeMutation = useMutation({
    mutationFn: async ({ monthId, income }: { monthId: string; income: number }) => {
      const { error } = await supabase
        .from('months')
        .update({ income, updated_at: new Date().toISOString() })
        .eq('id', monthId);

      if (error) throw error;
    },
    onMutate: async ({ monthId, income }) => {
      await queryClient.cancelQueries({ queryKey: ['months', user?.id] });
      const previousMonths = queryClient.getQueryData<Month[]>(['months', user?.id]);

      queryClient.setQueryData<Month[]>(['months', user?.id], (old) =>
        old?.map((m) => (m.id === monthId ? { ...m, income } : m))
      );

      return { previousMonths };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousMonths) {
        queryClient.setQueryData(['months', user?.id], context.previousMonths);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['months', user?.id] });
    },
  });

  const updateMonthReserveMutation = useMutation({
    mutationFn: async ({ monthId, reserve }: { monthId: string; reserve: number }) => {
      const { error } = await supabase
        .from('months')
        .update({ reserve_contribution: reserve, updated_at: new Date().toISOString() })
        .eq('id', monthId);

      if (error) throw error;
    },
    onMutate: async ({ monthId, reserve }) => {
      await queryClient.cancelQueries({ queryKey: ['months', user?.id] });
      const previousMonths = queryClient.getQueryData<Month[]>(['months', user?.id]);

      queryClient.setQueryData<Month[]>(['months', user?.id], (old) =>
        old?.map((m) => (m.id === monthId ? { ...m, reserve_contribution: reserve } : m))
      );

      return { previousMonths };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousMonths) {
        queryClient.setQueryData(['months', user?.id], context.previousMonths);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['months', user?.id] });
    },
  });

  return {
    months: query.data || [],
    isLoading: query.isLoading,
    createMonth: createMonthMutation.mutateAsync,
    updateMonthIncome: updateMonthIncomeMutation.mutateAsync,
    updateMonthReserve: updateMonthReserveMutation.mutateAsync,
  };
}
