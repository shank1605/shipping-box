import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { BoxInputSchema, type BoxInputDTO } from '../domain/schema'
import { useBoxesStore } from '../state/useBoxesStore'
import { computeCost } from '../domain/pricing'
import { ENV } from '../../../shared/env'
import { Card, CardHeader, CardTitle, CardContent } from '../../../shared/ui/card'
import { Button } from '../../../shared/ui/button'
import { Input } from '../../../shared/ui/input'
import { Label } from '../../../shared/ui/label'
import { Select } from '../../../shared/ui/select'

function hexToRgbString(hex: string): string {
    const clean = hex.replace('#', '')
    const bigint = parseInt(clean, 16)
    const r = (bigint >> 16) & 255
    const g = (bigint >> 8) & 255
    const b = bigint & 255
    return `${r}, ${g}, ${b}`
}

export default function AddBoxPage() {
    const add = useBoxesStore((s) => s.add)
    const loading = useBoxesStore((s) => s.loading)
    const { register, handleSubmit, setValue, formState: { errors }, watch } = useForm<BoxInputDTO>({
        resolver: zodResolver(BoxInputSchema),
        defaultValues: { receiver: '', weightKg: 0, colorRgb: '29, 78, 216', country: 'Sweden' },
    })
    const weight = watch('weightKg')
    const country = watch('country')
    const [hex, setHex] = useState('#1d4ed8')
    const costPreview = useMemo(() => computeCost(Number(weight || 0), country), [weight, country])

    const onColorChange = (h: string) => { 
        setHex(h)
        setValue('colorRgb', hexToRgbString(h), { shouldValidate: true })
     }
    const handleReset = () => {
        setHex('#1d4ed8')
        setValue('receiver', '')
        setValue('weightKg', 0)
        setValue('colorRgb', '29, 78, 216')
        setValue('country', 'Sweden')
    }
    const onSubmit = (input: BoxInputDTO) => {
        add({ ...input, weightKg: Math.max(0, Number(input.weightKg)) })
        handleReset()
    }
    return (
        <Card>
            <CardHeader><CardTitle>Add Box</CardTitle></CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-1">
                        <Label htmlFor="receiver">Receiver name</Label>
                        <Input id="receiver" placeholder="e.g. Shashank Bankey" {...register('receiver')} />
                        {errors.receiver && <p className="text-xs text-red-600">{errors.receiver.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input id="weight" type="number" step="0.01" min={0} {...register('weightKg', { valueAsNumber: true })} />
                        {errors.weightKg && <p className="text-xs text-red-600">{errors.weightKg.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label>Box colour (RGB)</Label>
                        <div className="flex items-center gap-3">
                            <input type="color" value={hex} onChange={(e) => onColorChange(e.target.value)} className="h-9 w-14 rounded border" />
                            <code className="text-sm bg-gray-100 px-2 py-1 rounded">rgb({watch('colorRgb')})</code>
                        </div>
                        {errors.colorRgb && <p className="text-xs text-red-600">{errors.colorRgb.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="country">Destination country</Label>
                        <Select id="country" {...register('country')}>
                            {(['Sweden', 'China', 'Brazil', 'Australia'] as const).map((c) => <option key={c} value={c}>{c}</option>)}
                        </Select>
                        <p className="text-xs text-gray-500">Rate: ₹{ENV.RATES[country].toFixed(2)} {ENV.COST_MODE === 'perKg' ? 'per kg' : 'per box'}. Estimated: ₹{costPreview.toFixed(2)}</p>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button type="reset" variant="outline" onClick={handleReset}>Reset</Button>
                        <Button disabled={loading} type="submit">{loading ? 'Saving…' : 'Save'}</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}