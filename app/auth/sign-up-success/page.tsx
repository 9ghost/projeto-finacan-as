import Link from 'next/link'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 font-display">
            {'Financa'}<span className="text-brand-green">{'Viva'}</span>
          </h1>
        </div>

        <div className="bg-surface-sidebar border border-border rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-4 font-display">Conta criada com sucesso!</h2>
          <p className="text-sm text-gray-400 mb-6">
            Verifique seu email para confirmar a conta antes de fazer login.
          </p>
          <Link
            href="/auth/login"
            className="inline-block bg-brand-green text-brand-green-dark font-semibold px-6 py-3 rounded-lg hover:bg-brand-green-hover transition-colors"
          >
            Ir para Login
          </Link>
        </div>
      </div>
    </div>
  )
}
