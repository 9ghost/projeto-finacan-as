import { z } from 'zod';

export const investmentSchema = z.object({
  type: z.string().min(1, 'Tipo é obrigatório'),
  name: z.string().min(1, 'Nome é obrigatório'),
  amount: z.coerce
    .number({ required_error: 'Valor é obrigatório' })
    .positive('Valor deve ser maior que zero'),
  return_rate: z.coerce.number().nullable().optional(),
});

export type InvestmentFormData = z.infer<typeof investmentSchema>;
