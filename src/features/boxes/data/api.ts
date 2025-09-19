import type { Box } from '../domain/types'
import type { BoxInputDTO } from '../domain/schema'

export async function apiCreateBox(input: BoxInputDTO): Promise<Box> {
    console.log(input)
    const res = await fetch('/api/boxes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) })
    console.log(res,"reponse")
    if (!res.ok) throw new Error('Failed to save')
    return res.json()
}
export async function apiListBoxes(): Promise<Box[]> {
    const res = await fetch('/api/boxes')
    if (!res.ok) throw new Error('Failed to load')
    return res.json()
}