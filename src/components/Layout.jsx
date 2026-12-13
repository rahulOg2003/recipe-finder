import{NavLink,Outlet,useLocation,Link} from 'react-router-dom'
import{useTheme} from '../hooks/useTheme'
import{useRef} from 'react'

const linkClass = ({isActive}) => `relative rounded-full px-2 py-1 transition-colors duration-300 sm:px-4 ${isActive ? "text-rose-600 dark:text-rose-400" : "text-rose-900 hover:bg-white/30 dark:text-rose-100 dark:hover:bg-white/5"}`

function Layout() {

    const{theme,toggleTheme} = useTheme()

    const path = useLocation().pathname.toLowerCase()
    // -1 hides the pill on pages that have no tab
    const activeTab = path === '/' ? 0 : path.startsWith('/favourites') ? 1 : -1
    // remember the last real tab, so the pill stays put on pages without a tab (e.g. recipe detail)
    const lastTab = useRef(0)
    if (activeTab !== -1) lastTab.current = activeTab
    const pillTab = activeTab === -1 ? lastTab.current : activeTab

    return(
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-orange-200 via-rose-100 to-fuchsia-200 bg-fixed dark:from-slate-950 dark:via-rose-950 dark:to-fuchsia-950 dark:text-rose-100">
            <header className="sticky top-3 z-50 mx-3 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/60 bg-white/30 px-3 py-3 shadow-lg shadow-rose-500/10 backdrop-blur-xl sm:mx-6 sm:gap-3 sm:px-6 sm:py-4 dark:border-white/10 dark:bg-white/5">
                <Link to='/'><p className="min-w-0 text-lg font-extrabold tracking-tight text-rose-600 sm:text-2xl dark:text-rose-400">FlavoursHub</p></Link>
               
                <nav className="relative md:absolute md:left-1/2 md:-translate-x-1/2 grid grid-cols-2 rounded-full border border-white/60 bg-rose-400/15 p-1 text-center text-sm font-medium shadow-inner shadow-rose-900/10 sm:text-base dark:border-white/10">
                    {/* sliding glass pill: the outer span moves, the inner span stretches on each move */}
                    <span aria-hidden="true" className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] transition duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none ${pillTab === 1 ? "translate-x-full" : "translate-x-0"}`}>
                        <span key={pillTab} className="block h-full animate-liquid rounded-full border border-white/80 bg-gradient-to-b from-white/70 via-white/10 to-white/40 shadow-[inset_0_1px_1px_white,inset_0_-4px_8px_rgba(255,255,255,0.5),0_4px_12px_rgba(244,63,94,0.25)] backdrop-blur-md backdrop-saturate-200 motion-reduce:animate-none dark:border-white/20 dark:from-white/25 dark:via-white/5 dark:to-white/15 dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),inset_0_-4px_8px_rgba(255,255,255,0.1),0_4px_12px_rgba(244,63,94,0.3)]" />
                    </span>
                    <NavLink to ="/" end className={linkClass}>Home</NavLink>
                    <NavLink to ="/favourites" className={linkClass}>Favourites</NavLink>
                </nav>

                <button type='button' onClick={toggleTheme} className="grid size-9 shrink-0 place-items-center rounded-full border border-white/60 bg-white/30 text-lg leading-none text-rose-900 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none hover:scale-110 hover:bg-white/50 hover:text-rose-600 focus-visible:ring-2 focus-visible:ring-rose-400/60 active:animate-liquid motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:animate-none sm:size-10 sm:text-xl dark:border-white/10 dark:bg-white/5 dark:text-rose-100 dark:hover:bg-white/10 dark:hover:text-rose-400" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode" }>{theme === "dark" ? "☀" : "☾"}</button>
                
            </header>
            

            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
                <Outlet />
            </main>

            <footer className="mx-3 mb-3 rounded-2xl border border-white/60 bg-white/30 px-4 py-5 text-center text-sm font-medium tracking-wide text-rose-900 shadow-lg shadow-rose-500/10 backdrop-blur-xl sm:mx-6 sm:py-6 dark:border-white/10 dark:bg-white/5 dark:text-rose-100">© 2026 Rahul</footer>

        </div>
    )
    
}

export default Layout
