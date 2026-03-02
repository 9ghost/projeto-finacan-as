import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'FinancaViva Pro - Controle Financeiro',
  description: 'Gerencie suas financas com inteligencia e seguranca. Controle de gastos, investimentos, reserva de emergencia e wallets compartilhadas.',
}

export const viewport: Viewport = {
  themeColor: '#080b10',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-surface antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
