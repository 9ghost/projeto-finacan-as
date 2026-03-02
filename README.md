# FinançaViva Pro

Aplicação moderna de controle financeiro pessoal com análises inteligentes e recursos avançados.

## Funcionalidades

- **Autenticação Segura**: Sistema de login e cadastro com Supabase Auth
- **Dashboard Inteligente**: Visão completa das suas finanças com análises automáticas
- **Gestão de Despesas**: Controle completo de gastos fixos e variáveis
- **Investimentos**: Acompanhamento de aportes e evolução patrimonial
- **Reserva de Emergência**: Cálculo automático e acompanhamento de meta
- **Histórico**: Análise da evolução financeira ao longo dos meses
- **Exportação de Dados**: Backup completo em JSON
- **Multi-usuário**: Cada pessoa tem seus dados isolados e seguros

## Tecnologias

- **Frontend**: React + TypeScript + Vite
- **Estilização**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **Design**: Dark theme com fonte Syne + JetBrains Mono

## Como Usar

### Pré-requisitos

- Node.js 18+
- Conta Supabase (já configurada)

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

### Build para Produção

```bash
npm run build
```

## Estrutura do Projeto

```
src/
├── components/        # Componentes reutilizáveis
│   ├── Auth.tsx      # Tela de login/registro
│   ├── Modal.tsx     # Modal genérico
│   ├── Layout/       # Layout da aplicação
│   └── Dashboard/    # Componentes do dashboard
├── contexts/         # Contextos React
│   └── AuthContext   # Gerenciamento de autenticação
├── hooks/            # Hooks customizados
│   └── useFinancialData.ts  # Hook principal de dados
├── lib/              # Utilitários e configurações
│   ├── supabase.ts   # Cliente Supabase
│   ├── constants.ts  # Constantes (categorias, tipos)
│   └── utils.ts      # Funções auxiliares
└── pages/            # Páginas da aplicação
    ├── Dashboard.tsx
    ├── Expenses.tsx
    ├── Investments.tsx
    ├── Reserve.tsx
    └── History.tsx
```

## Funcionalidades Futuras

- Gráficos interativos com Chart.js
- Metas personalizadas por categoria
- Notificações de vencimentos
- Relatórios em PDF
- Modo de visualização compartilhada
- Importação de extratos bancários
- App mobile

## Segurança

- RLS (Row Level Security) ativo em todas as tabelas
- Cada usuário acessa apenas seus dados
- Senhas criptografadas pelo Supabase Auth
- Validação de dados no frontend e backend

## Créditos

Desenvolvido com Claude Code
