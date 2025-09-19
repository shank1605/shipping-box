
export const ENV = {
  RATES: {
    Sweden: Number(import.meta.env.RATE_SWEDEN ?? 7.35),
    China: Number(import.meta.env.RATE_CHINA ?? 11.53),
    Brazil: Number(import.meta.env.RATE_BRAZIL ?? 15.63),
    Australia: Number(import.meta.env.RATE_AUSTRALIA ?? 50.09),
  } as Record<string, number>,
  COST_MODE: (import.meta.env.COST_MODE as 'perKg' | 'perBox') || 'perKg',
} as const
