'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Month } from '@/lib/types'
import { useAuthUser } from '@/hooks/useAuthUser'

export function useMonthsQuery() {
  const userId = useAuthUser()
  const supabase = createClient()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['months', userId],
    queryFn: async () => {
      if (!userId) return []
      const { data, error } = await supabase
        .from('months')
        .select('*')
        .eq('user_id', userId)
        .order('month_key', { ascending: false })

      if (error) throw error
      return data as Month[]
    },
    enabled: !!userId,
  })

  const createMonthMutation = useMutation({
    mutationFn: async (monthKey: string) => {
      if (!userId) throw new Error('User not authenticated')
      const { data, error } = await supabase
        .from('months')
        .insert([{ user_id: userId, month_key: monthKey }])
        .select()
        .single()

      if (error) throw error
      return data as Month
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['months', userId] })
    },
  })

  const updateMonthIncomeMutation = useMutation({
    mutationFn: async ({ monthId, income }: { monthId: string; income: number }) => {
      const { error } = await supabase
        .from('months')
        .update({ income, updated_at: new Date().toISOString() })
        .eq('id', monthId)

      if (error) throw error
    },
    onMutate: async ({ monthId, income }) => {
      await queryClient.cancelQueries({ queryKey: ['months', userId] })
      const previousMonths = queryClient.getQueryData<Month[]>(['months', userId])

      queryClient.setQueryData<Month[]>(['months', userId], (old) =>
        old?.map((m) => (m.id === monthId ? { ...m, income } : m))
      )

      return { previousMonths }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousMonths) {
        queryClient.setQueryData(['months', userId], context.previousMonths)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['months', userId] })
    },
  })

  const updateMonthReserveMutation = useMutation({
    mutationFn: async ({ monthId, reserve }: { monthId: string; reserve: number }) => {
      const { error } = await supabase
        .from('months')
        .update({ reserve_contribution: reserve, updated_at: new Date().toISOString() })
        .eq('id', monthId)

      if (error) throw error
    },
    onMutate: async ({ monthId, reserve }) => {
      await queryClient.cancelQueries({ queryKey: ['months', userId] })
      const previousMonths = queryClient.getQueryData<Month[]>(['months', userId])

      queryClient.setQueryData<Month[]>(['months', userId], (old) =>
        old?.map((m) => (m.id === monthId ? { ...m, reserve_contribution: reserve } : m))
      )

      return { previousMonths }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousMonths) {
        queryClient.setQueryData(['months', userId], context.previousMonths)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['months', userId] })
    },
  })

  return {
    months: query.data || [],
    isLoading: query.isLoading,
    createMonth: createMonthMutation.mutateAsync,
    updateMonthIncome: updateMonthIncomeMutation.mutateAsync,
    updateMonthReserve: updateMonthReserveMutation.mutateAsync,
  }
}
