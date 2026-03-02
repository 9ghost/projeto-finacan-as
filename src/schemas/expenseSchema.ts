import { z } from 'zod';

export const expenseSchema = z.object({
  date: z.string().min(1, 'Data é obrigatória'),
  amount: z.coerce
    .number({ required_error: 'Valor é obrigatório' })
    .positive('Valor deve ser maior que zero'),
  description: z.string().min(1, 'Descrição é obrigatória'),
  category: z.string().min(1, 'Categoria é obrigatória'),
  subcategory: z.string().optional(),
  is_fixed: z.boolean().default(false),
  note: z.string().optional(),
});

export type ExpenseFormData = z.infer<typeof expenseSchema>;
