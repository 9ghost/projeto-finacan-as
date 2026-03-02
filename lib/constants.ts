export const CATEGORIES = [
  { key: 'moradia', label: 'Moradia', maxPct: 0.30, group: 'Essencial' },
  { key: 'contas', label: 'Contas da Casa', maxPct: 0.10, group: 'Essencial' },
  { key: 'mercado', label: 'Alimentacao Basica', maxPct: 0.15, group: 'Essencial' },
  { key: 'saude', label: 'Saude', maxPct: 0.10, group: 'Essencial' },
  { key: 'transporte', label: 'Transporte', maxPct: 0.15, group: 'Essencial' },
  { key: 'restaurante', label: 'Alimentacao Fora', maxPct: 0.08, group: 'Variavel' },
  { key: 'lazer', label: 'Lazer & Entretenimento', maxPct: 0.10, group: 'Variavel' },
  { key: 'compras', label: 'Compras & Vestuario', maxPct: 0.08, group: 'Variavel' },
  { key: 'educacao', label: 'Educacao', maxPct: 0.10, group: 'Variavel' },
  { key: 'bemestar', label: 'Bem-estar & Estetica', maxPct: 0.07, group: 'Variavel' },
  { key: 'streaming', label: 'Assinaturas', maxPct: 0.04, group: 'Variavel' },
  { key: 'outros', label: 'Outros', maxPct: 0.05, group: 'Outros' },
] as const;

export const CATEGORY_COLORS: Record<string, string> = {
  moradia: '#ff5f6d',
  contas: '#ffc94a',
  mercado: '#3de8b0',
  saude: '#ff88a0',
  transporte: '#58a6ff',
  restaurante: '#ffab70',
  lazer: '#b57bee',
  compras: '#f97583',
  educacao: '#79c0ff',
  bemestar: '#56d364',
  streaming: '#d2a8ff',
  outros: '#8899b0',
};

export const INVESTMENT_TYPES = [
  { key: 'renda_fixa', label: 'Renda Fixa (CDB, Tesouro...)' },
  { key: 'acoes', label: 'Acoes' },
  { key: 'fii', label: 'FIIs' },
  { key: 'crypto', label: 'Criptomoedas' },
  { key: 'previdencia', label: 'Previdencia Privada' },
  { key: 'exterior', label: 'Exterior (ETF, BDR...)' },
  { key: 'poupanca', label: 'Poupanca' },
  { key: 'outros', label: 'Outros' },
] as const;

export const INVESTMENT_COLORS: Record<string, string> = {
  renda_fixa: '#3de8b0',
  acoes: '#58a6ff',
  fii: '#ffc94a',
  crypto: '#f97583',
  previdencia: '#b57bee',
  exterior: '#79c0ff',
  poupanca: '#ffab70',
  outros: '#8899b0',
};
