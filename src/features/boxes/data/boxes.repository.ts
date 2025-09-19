import type { Box } from '../domain/types'
import type { BoxInputDTO } from '../domain/schema'
import { apiCreateBox, apiListBoxes } from './api'
export interface BoxesRepository {
    list(): Promise<Box[]>
    create(input: BoxInputDTO): Promise<Box>
}
export const HttpBoxesRepository: BoxesRepository = { list: apiListBoxes, create: apiCreateBox }