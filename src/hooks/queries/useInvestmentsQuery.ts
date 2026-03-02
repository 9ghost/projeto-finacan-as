import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Investment } from '../useFinancialData';

export function useInvestmentsQuery() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['investments', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from('investments')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Investment[];
    },
    enabled: !!user,
  });

  const addInvestmentMutation = useMutation({
    mutationFn: async (investment: Omit<Investment, 'id'>) => {
      if (!user) throw new Error('User not authenticated');
      const { data, error } = await supabase
        .from('investments')
        .insert([{ ...investment, user_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      return data as Investment;
    },
    onMutate: async (newInvestment) => {
      await queryClient.cancelQueries({ queryKey: ['investments', user?.id] });
      const previousInvestments = queryClient.getQueryData<Investment[]>(['investments', user?.id]);

      const optimisticInvestment = {
        ...newInvestment,
        id: `temp-${Date.now()}`,
      } as Investment;

      queryClient.setQueryData<Investment[]>(['investments', user?.id], (old) =>
        [optimisticInvestment, ...(old || [])]
      );

      return { previousInvestments };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousInvestments) {
        queryClient.setQueryData(['investments', user?.id], context.previousInvestments);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['investments', user?.id] });
    },
  });

  const deleteInvestmentMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('investments').delete().eq('id', id);
      if (error) throw error;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['investments', user?.id] });
      const previousInvestments = queryClient.getQueryData<Investment[]>(['investments', user?.id]);

      queryClient.setQueryData<Investment[]>(['investments', user?.id], (old) =>
        old?.filter((i) => i.id !== id)
      );

      return { previousInvestments };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousInvestments) {
        queryClient.setQueryData(['investments', user?.id], context.previousInvestments);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['investments', user?.id] });
    },
  });

  return {
    investments: query.data || [],
    isLoading: query.isLoading,
    addInvestment: addInvestmentMutation.mutateAsync,
    deleteInvestment: deleteInvestmentMutation.mutateAsync,
  };
}
