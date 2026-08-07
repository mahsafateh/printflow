import { z } from 'zod'

export const printerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(80, 'Keep it under 80 characters'),
  model: z
    .string()
    .trim()
    .max(120, 'Keep it under 120 characters')
    .optional()
    .or(z.literal('')),
  notes: z
    .string()
    .trim()
    .max(500, 'Keep it under 500 characters')
    .optional()
    .or(z.literal(''))
})

export type PrinterInput = z.infer<typeof printerSchema>
