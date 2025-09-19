import { ENV } from '../../../shared/env'
export function computeCost(weightKg: number, country: string) {
const rate = ENV.RATES[country] ?? 0
const multiplier = ENV.COST_MODE === 'perKg' ? Math.max(0, weightKg) : 1
return Number((multiplier * rate).toFixed(2))
}