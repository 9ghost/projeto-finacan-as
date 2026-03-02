'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Investment } from '@/lib/types'
import { useAuthUser } from '@/hooks/useAuthUser'

export function useInvestmentsQuery() {
  const userId = useAuthUser()
  const supabase = createClient()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['investments', userId],
    queryFn: async () => {
      if (!userId) return []
      const { data, error } = await supabase
        .from('investments')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error
      return data as Investment[]
    },
    enabled: !!userId,
  })

  const addInvestmentMutation = useMutation({
    mutationFn: async (investment: Omit<Investment, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
      if (!userId) throw new Error('User not authenticated')
      const { data, error } = await supabase
        .from('investments')
        .insert([{ ...investment, user_id: userId }])
        .select()
        .single()

      if (error) throw error
      return data as Investment
    },
    onMutate: async (newInvestment) => {
      await queryClient.cancelQueries({ queryKey: ['investments', userId] })
      const previousInvestments = queryClient.getQueryData<Investment[]>(['investments', userId])

      const optimisticInvestment = {
        ...newInvestment,
        id: `temp-${Date.now()}`,
        user_id: userId!,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as Investment

      queryClient.setQueryData<Investment[]>(['investments', userId], (old) =>
        [optimisticInvestment, ...(old || [])]
      )

      return { previousInvestments }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousInvestments) {
        queryClient.setQueryData(['investments', userId], context.previousInvestments)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['investments', userId] })
    },
  })

  const deleteInvestmentMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('investments').delete().eq('id', id)
      if (error) throw error
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['investments', userId] })
      const previousInvestments = queryClient.getQueryData<Investment[]>(['investments', userId])

      queryClient.setQueryData<Investment[]>(['investments', userId], (old) =>
        old?.filter((i) => i.id !== id)
      )

      return { previousInvestments }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousInvestments) {
        queryClient.setQueryData(['investments', userId], context.previousInvestments)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['investments', userId] })
    },
  })

  return {
    investments: query.data || [],
    isLoading: query.isLoading,
    addInvestment: addInvestmentMutation.mutateAsync,
    deleteInvestment: deleteInvestmentMutation.mutateAsync,
  }
}
