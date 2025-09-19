export type Country = 'Sweden' | 'China' | 'Brazil' | 'Australia'
export interface BoxInput {
    receiver: string
    weightKg: number
    colorRgb: string
    country: Country
}
export interface Box extends BoxInput {
    id: string
    costInInr: number
    createdAt: string
}