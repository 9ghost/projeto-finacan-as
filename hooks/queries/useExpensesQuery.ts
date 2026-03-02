'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Expense } from '@/lib/types'
import { useAuthUser } from '@/hooks/useAuthUser'

export function useExpensesQuery() {
  const userId = useAuthUser()
  const supabase = createClient()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['expenses', userId],
    queryFn: async () => {
      if (!userId) return []
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false })

      if (error) throw error
      return data as Expense[]
    },
    enabled: !!userId,
  })

  const addExpenseMutation = useMutation({
    mutationFn: async (expense: Omit<Expense, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
      if (!userId) throw new Error('User not authenticated')
      const { data, error } = await supabase
        .from('expenses')
        .insert([{ ...expense, user_id: userId }])
        .select()
        .single()

      if (error) throw error
      return data as Expense
    },
    onMutate: async (newExpense) => {
      await queryClient.cancelQueries({ queryKey: ['expenses', userId] })
      const previousExpenses = queryClient.getQueryData<Expense[]>(['expenses', userId])

      const optimisticExpense = {
        ...newExpense,
        id: `temp-${Date.now()}`,
        user_id: userId!,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as Expense

      queryClient.setQueryData<Expense[]>(['expenses', userId], (old) =>
        [optimisticExpense, ...(old || [])]
      )

      return { previousExpenses }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousExpenses) {
        queryClient.setQueryData(['expenses', userId], context.previousExpenses)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', userId] })
    },
  })

  const updateExpenseMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Expense> }) => {
      const { error } = await supabase
        .from('expenses')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)

      if (error) throw error
    },
    onMutate: async ({ id, updates }) => {
      await queryClient.cancelQueries({ queryKey: ['expenses', userId] })
      const previousExpenses = queryClient.getQueryData<Expense[]>(['expenses', userId])

      queryClient.setQueryData<Expense[]>(['expenses', userId], (old) =>
        old?.map((e) => (e.id === id ? { ...e, ...updates } : e))
      )

      return { previousExpenses }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousExpenses) {
        queryClient.setQueryData(['expenses', userId], context.previousExpenses)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', userId] })
    },
  })

  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('expenses').delete().eq('id', id)
      if (error) throw error
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['expenses', userId] })
      const previousExpenses = queryClient.getQueryData<Expense[]>(['expenses', userId])

      queryClient.setQueryData<Expense[]>(['expenses', userId], (old) =>
        old?.filter((e) => e.id !== id)
      )

      return { previousExpenses }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousExpenses) {
        queryClient.setQueryData(['expenses', userId], context.previousExpenses)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', userId] })
    },
  })

  return {
    expenses: query.data || [],
    isLoading: query.isLoading,
    addExpense: addExpenseMutation.mutateAsync,
    updateExpense: updateExpenseMutation.mutateAsync,
    deleteExpense: deleteExpenseMutation.mutateAsync,
  }
}
