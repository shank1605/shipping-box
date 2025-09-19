import { useEffect } from 'react'
import { useBoxesStore } from '../state/useBoxesStore'
import { Card, CardHeader, CardTitle, CardContent } from '../../../shared/ui/card'
import { Table, THead, TBody, TR, TH, TD } from '../../../shared/ui/table'
import { inr } from '../../../shared/currency'

function ColorSwitch({ rgb }: { rgb: string }) {
    return <span aria-label={rgb} title={rgb} className="inline-block h-5 w-8 rounded border" style={{ backgroundColor: `rgb(${rgb})` }} />
}

export default function BoxesPage() {
    const { boxes, load, loading, error } = useBoxesStore()
    useEffect(() => {
        load()
     }, [])
    return (
        <Card>
            <CardHeader><CardTitle>Boxes</CardTitle></CardHeader>
            <CardContent>
                {error && <div className="text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded mb-3">{error}</div>}
                <div className="overflow-x-auto">
                    <Table>
                        <THead>
                            <TR>
                                <TH>Receiver</TH>
                                <TH>Weight (kg)</TH>
                                <TH>Colour</TH>
                                <TH>Destination</TH>
                                <TH>Shipping cost (INR)</TH>
                            </TR>
                        </THead>
                        <TBody>
                            {loading && (<TR><TD colSpan={5}>Loading…</TD></TR>)}
                            {!loading && boxes.length === 0 && (<TR><TD colSpan={5} className="text-gray-500 py-6">No boxes yet. Add one on “Add Box”.</TD></TR>)}
                            {boxes.map((b) => (
                                <TR key={b.id}>
                                    <TD>{b.receiver}</TD>
                                    <TD>{b.weightKg}</TD>
                                    <TD><ColorSwitch rgb={b.colorRgb} /></TD>
                                    <TD>{b.country}</TD>
                                    <TD className="font-medium">{inr.format(b.costInInr)}</TD>
                                </TR>
                            ))}
                        </TBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}