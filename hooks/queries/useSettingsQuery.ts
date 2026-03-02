'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Settings } from '@/lib/types'
import { useAuthUser } from '@/hooks/useAuthUser'

export function useSettingsQuery() {
  const userId = useAuthUser()
  const supabase = createClient()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['settings', userId],
    queryFn: async () => {
      if (!userId) return null
      const { data, error } = await supabase
        .from('settings')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle()

      if (error) throw error
      return data as Settings | null
    },
    enabled: !!userId,
  })

  const updateSettingsMutation = useMutation({
    mutationFn: async (updates: Partial<Settings>) => {
      if (!userId) throw new Error('User not authenticated')
      const { error } = await supabase
        .from('settings')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('user_id', userId)

      if (error) throw error
    },
    onMutate: async (updates) => {
      await queryClient.cancelQueries({ queryKey: ['settings', userId] })
      const previousSettings = queryClient.getQueryData<Settings>(['settings', userId])

      queryClient.setQueryData<Settings | null>(['settings', userId], (old) =>
        old ? { ...old, ...updates } : null
      )

      return { previousSettings }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousSettings) {
        queryClient.setQueryData(['settings', userId], context.previousSettings)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['settings', userId] })
    },
  })

  return {
    settings: query.data,
    isLoading: query.isLoading,
    updateSettings: updateSettingsMutation.mutateAsync,
  }
}
