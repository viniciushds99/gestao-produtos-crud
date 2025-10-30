import { z } from "zod";


export const productSchema = z.object({
  name: z
    .string()
    .min(3, "O nome deve ter pelo menos 3 caracteres"),

  description: z
    .string()
    .min(5, "A descrição deve ter pelo menos 5 caracteres"),

  price: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Preço inválido, use formato numérico ex: 10.99"),

  category: z
    .string(),

  stockQuantity: z
    .string()
    .regex(/^\d+$/, "A quantidade deve ser um número inteiro"),
});

export type ProductFormData = z.infer<typeof productSchema>;