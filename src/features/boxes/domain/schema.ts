import { z } from 'zod'
export const BoxInputSchema = z.object({
receiver: z.string().trim().min(1, 'Receiver name is required'),
weightKg: z.number({ invalid_type_error: 'Weight is required' }).min(0, 'Negative values are not permitted'),
colorRgb: z.string().regex(/^\d{1,3},\s?\d{1,3},\s?\d{1,3}$/,'RGB like "255, 255, 255"'),
country: z.enum(['Sweden','China','Brazil','Australia']),
})
export type BoxInputDTO = z.infer<typeof BoxInputSchema>