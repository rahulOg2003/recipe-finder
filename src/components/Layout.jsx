import{NavLink,Outlet} from 'react-router-dom'

function Layout() {

    return(
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-orange-200 via-rose-100 to-fuchsia-200 bg-fixed">
            <header className="sticky top-3 z-10 mx-3 mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/30 px-4 py-3 shadow-lg shadow-rose-500/10 backdrop-blur-xl sm:mx-6 sm:px-6 sm:py-4">
                <h1 className="text-xl font-extrabold tracking-tight text-rose-600 sm:text-2xl">FlavourHub</h1>
                <nav className="flex gap-1 rounded-full border border-white/60 bg-white/30 p-1 text-sm font-medium sm:text-base">
                    <NavLink to ="/" end className={({isActive}) => isActive ? "rounded-full bg-white/70 px-3 py-1 text-rose-600 shadow sm:px-4" : "rounded-full px-3 py-1 text-rose-900 transition hover:bg-white/40 sm:px-4"}>Home</NavLink>
                    <NavLink to ="/favourites" className={({isActive}) => isActive ? "rounded-full bg-white/70 px-3 py-1 text-rose-600 shadow sm:px-4" : "rounded-full px-3 py-1 text-rose-900 transition hover:bg-white/40 sm:px-4"} >Favourites</NavLink>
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
