import{NavLink,Outlet,useLocation} from 'react-router-dom'

const linkClass = ({isActive}) => `relative rounded-full px-2 py-1 transition-colors duration-300 sm:px-4 ${isActive ? "text-rose-600" : "text-rose-900 hover:bg-white/30"}`

function Layout() {

    const path = useLocation().pathname.toLowerCase()
    // -1 hides the pill on pages that have no tab
    const activeTab = path === '/' ? 0 : path.startsWith('/favourites') ? 1 : -1

    return(
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-orange-200 via-rose-100 to-fuchsia-200 bg-fixed">
            <header className="sticky top-3 z-50 mx-3 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/60 bg-white/30 px-3 py-3 shadow-lg shadow-rose-500/10 backdrop-blur-xl sm:mx-6 sm:gap-3 sm:px-6 sm:py-4">
                <h1 className="min-w-0 text-lg font-extrabold tracking-tight text-rose-600 sm:text-2xl">FlavoursHub</h1>
                <nav className="relative grid grid-cols-2 rounded-full border border-white/60 bg-rose-400/15 p-1 text-center text-sm font-medium shadow-inner shadow-rose-900/10 sm:text-base">
                    {/* sliding glass pill: the outer span moves, the inner span stretches on each move */}
                    <span aria-hidden="true" className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] transition duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none ${activeTab === 1 ? "translate-x-full" : "translate-x-0"} ${activeTab === -1 ? "opacity-0" : "opacity-100"}`}>
                        <span key={activeTab} className="block h-full animate-liquid rounded-full border border-white/80 bg-gradient-to-b from-white/70 via-white/10 to-white/40 shadow-[inset_0_1px_1px_white,inset_0_-4px_8px_rgba(255,255,255,0.5),0_4px_12px_rgba(244,63,94,0.25)] backdrop-blur-md backdrop-saturate-200 motion-reduce:animate-none" />
                    </span>
                    <NavLink to ="/" end className={linkClass}>Home</NavLink>
                    <NavLink to ="/favourites" className={linkClass}>Favourites</NavLink>
                </nav>
                
            </header>
            

            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
                <Outlet />
            </main>

            <footer className="mx-3 mb-3 rounded-2xl border border-white/60 bg-white/30 px-4 py-5 text-center text-sm font-medium tracking-wide text-rose-900 shadow-lg shadow-rose-500/10 backdrop-blur-xl sm:mx-6 sm:py-6">© 2026 Rahul</footer>

        </div>
    )
    
}

export default Layout
