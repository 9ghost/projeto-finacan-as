import Link from 'next/link'

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-surface-sidebar border border-border rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-4 font-display text-brand-red">Erro de Autenticacao</h2>
          <p className="text-sm text-gray-400 mb-6">
            {params?.error ? `Codigo: ${params.error}` : 'Ocorreu um erro desconhecido.'}
          </p>
          <Link
            href="/auth/login"
            className="inline-block bg-brand-green text-brand-green-dark font-semibold px-6 py-3 rounded-lg hover:bg-brand-green-hover transition-colors"
          >
            Voltar ao Login
          </Link>
        </div>
      </div>
    </div>
  )
}
