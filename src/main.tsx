import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './styles/global.css'
import { router } from './app/router'

async function enableMocks() {
  if (import.meta.env.DEV) {
    const { worker } = await import('./features/boxes/data/msw/browser')
    const swUrl = `${import.meta.env.BASE_URL}mockServiceWorker.js`
  await worker.start({
    serviceWorker: { url: swUrl },
    onUnhandledRequest: 'bypass',
  })
  }
}

enableMocks().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  )
})


