import { setupWorker } from 'msw/browser'
import { handlers } from '../src/features/boxes/data/msw/handlers'
export const worker = setupWorker(...handlers)