import { z } from 'zod';

export const investmentSchema = z.object({
  type: z.string().min(1, 'Tipo e obrigatorio'),
  name: z.string().min(1, 'Nome e obrigatorio').max(200, 'Maximo 200 caracteres'),
  amount: z.coerce
    .number({ required_error: 'Valor e obrigatorio' })
    .positive('Valor deve ser maior que zero'),
  return_rate: z.coerce.number().nullable().optional(),
});

export type InvestmentFormData = z.infer<typeof investmentSchema>;
