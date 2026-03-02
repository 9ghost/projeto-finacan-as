import { z } from 'zod';

export const expenseSchema = z.object({
  date: z.string().min(1, 'Data e obrigatoria'),
  amount: z.coerce
    .number({ required_error: 'Valor e obrigatorio' })
    .positive('Valor deve ser maior que zero'),
  description: z.string().min(1, 'Descricao e obrigatoria').max(200, 'Maximo 200 caracteres'),
  category: z.string().min(1, 'Categoria e obrigatoria'),
  subcategory: z.string().optional(),
  is_fixed: z.boolean().default(false),
  note: z.string().max(500, 'Maximo 500 caracteres').optional(),
});

export type ExpenseFormData = z.infer<typeof expenseSchema>;
