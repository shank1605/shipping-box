import { http, HttpResponse } from 'msw'
import { computeCost } from '../../domain/pricing'
import { BoxInputSchema } from '../../domain/schema'

const STORAGE_KEY = 'shipping-boxes'
const readAll = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
const writeAll = (all: any[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(all))

export const handlers = [
    http.get('/api/boxes', () => {
        return HttpResponse.json(readAll()) 
    }),
    http.post('/api/boxes', async ({ request }) => {
        const raw = await request.json() as any
        const parsedData = BoxInputSchema.safeParse({ ...raw, weightKg: Number(raw.weightKg) })
        if (!parsedData.success) return new HttpResponse(parsedData.error.issues[0]?.message || 'Invalid Payload', { status: 400 })
        const boxData = parsedData.data
        const safeWeight = Math.max(0, Number(boxData.weightKg))
        const newItem = {
            id: crypto.randomUUID(),
            receiver: boxData.receiver,
            weightKg: safeWeight,
            colorRgb: boxData.colorRgb,
            country: boxData.country,
            costInInr: computeCost(safeWeight, boxData.country),
            createdAt: new Date().toISOString(),
        }
        const all = readAll() 
        all.unshift(newItem) 
        writeAll(all)
        return HttpResponse.json(newItem, { status: 201 })
    }),
]