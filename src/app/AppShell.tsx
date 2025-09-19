import { Outlet, NavLink } from 'react-router-dom'
import { Navbar } from '../shared/ui/navbar'
import { Bounce, ToastContainer } from 'react-toastify'
export default function AppShell() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar title="Shipping Box">
                <NavLink to="/" className={({ isActive }) => `px-3 py-2 rounded-full ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}>Add Box</NavLink>
                <NavLink to="/list" className={({ isActive }) => `px-3 py-2 rounded-full ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}>List</NavLink>
            </Navbar>
            <main className="container max-w-5xl py-6 flex-1">
                <Outlet />
            </main>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <footer className="text-xs text-gray-500 text-center py-4">© {new Date().getFullYear()} Shipping Box</footer>
        </div>
    )
}
