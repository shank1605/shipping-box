import { createBrowserRouter } from 'react-router-dom'
import AppShell from './AppShell'
import AddBoxPage from '../features/boxes/ui/AddBoxPage'
import BoxesPage from '../features/boxes/ui/BoxesPage'

export const router = createBrowserRouter([
    {
        path: '/', element: <AppShell />,
        children: [{ index: true, element: <AddBoxPage /> },
        { path: 'list', element: <BoxesPage /> }]
    },
])