import { create } from 'zustand'
import type { Box } from '../domain/types'
import type { BoxInputDTO } from '../domain/schema'
import { HttpBoxesRepository } from '../data/boxes.repository'
import { Bounce, toast } from 'react-toastify'

type State = {
    boxes: Box[]
    loading: boolean
    error?: string
}
type Actions = {
    load: () => Promise<void>
    add: (input: BoxInputDTO) => Promise<void>
}

export const useBoxesStore = create<State & Actions>((set) => ({
    boxes: [],
    loading: false,
    error: undefined,
    load: async () => {
        set({ loading: true, error: undefined })
        try {
            const data = await HttpBoxesRepository.list()
            set({ boxes: data, loading: false })

        }
        catch (e: any) {
            set({ error: e.message ?? 'Load failed', loading: false })

        }
    },
    add: async (input) => {
        set({ loading: true, error: undefined })
        try {
            const saved = await HttpBoxesRepository.create(input)
            console.log(saved)
            set((s) => ({ boxes: [saved, ...s.boxes], loading: false }))
            toast.info('Box saved successfully.', {
                position: "bottom-left",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            })
        }
        catch (e: any) {
            console.log(e, "error")
            set({ error: e.message ?? 'Save failed', loading: false })
            toast.error('Something Went Wrong', {
                position: "bottom-left",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            })
        }
    },
}))