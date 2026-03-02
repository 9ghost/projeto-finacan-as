'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema, type SignupFormData } from '@/schemas/authSchema'
import Link from 'next/link'

export default function SignUpPage() {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const { register, handleSubmit, formState: { errors } } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (formData: SignupFormData) => {
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
            `${window.location.origin}/dashboard`,
          data: {
            full_name: formData.fullName,
          },
        },
      })
      if (error) throw error
      router.push('/auth/sign-up-success')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 font-display">
            {'Financa'}<span className="text-brand-green">{'Viva'}</span>
          </h1>
          <p className="text-sm text-gray-500 font-mono">
            {'PRO \u00B7 CONTROLE FINANCEIRO'}
          </p>
        </div>

        <div className="bg-surface-sidebar border border-border rounded-2xl p-8">
          <div className="flex gap-2 mb-6">
            <Link
              href="/auth/login"
              className="flex-1 py-2 px-4 rounded-lg font-semibold text-center bg-surface-input text-gray-400 hover:text-white transition-colors"
            >
              Entrar
            </Link>
            <div className="flex-1 py-2 px-4 rounded-lg font-semibold text-center bg-brand-green text-brand-green-dark">
              Criar Conta
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                {...register('fullName')}
                className="w-full bg-surface-input border border-border-input rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-green transition-colors"
                placeholder="Seu nome"
              />
              {errors.fullName && (
                <p className="text-brand-red text-xs mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                Email
              </label>
              <input
                type="email"
                {...register('email')}
                className="w-full bg-surface-input border border-border-input rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-green transition-colors"
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="text-brand-red text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                Senha
              </label>
              <input
                type="password"
                {...register('password')}
                className="w-full bg-surface-input border border-border-input rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-green transition-colors"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-brand-red text-xs mt-1">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                Confirmar Senha
              </label>
              <input
                type="password"
                {...register('confirmPassword')}
                className="w-full bg-surface-input border border-border-input rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-green transition-colors"
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="text-brand-red text-xs mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>

            {error && (
              <div className="bg-brand-red/10 border border-brand-red/20 rounded-lg p-3 text-sm text-brand-red">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-brand-green text-brand-green-dark font-semibold py-3 rounded-lg hover:bg-brand-green-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processando...' : 'Criar Conta'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Gerencie suas financas com inteligencia e seguranca
        </p>
      </div>
    </div>
  )
}
