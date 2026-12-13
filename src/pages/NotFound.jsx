import {Link, useLocation, useNavigate} from 'react-router-dom'

const buttonBase = "rounded-full px-4 py-2 text-sm font-medium transition duration-300 outline-none hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-rose-400/60 active:animate-liquid motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:animate-none sm:text-base"

// primary: tinted rose glass; secondary: the plain glass chip used elsewhere
const primaryClass = `${buttonBase} border border-white/70 bg-rose-500/80 text-white shadow-lg shadow-rose-500/30 backdrop-blur-xl hover:bg-rose-500 hover:shadow-xl hover:shadow-rose-500/40 dark:border-white/20 dark:bg-rose-500/70 dark:hover:bg-rose-500/90`
const secondaryClass = `${buttonBase} border border-white/70 bg-white/30 text-rose-900 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 hover:bg-white/50 hover:text-rose-600 hover:shadow-xl hover:shadow-rose-500/20 focus-visible:bg-white/50 dark:border-white/15 dark:bg-white/5 dark:text-rose-100 dark:hover:bg-white/10 dark:hover:text-rose-400`

function NotFound() {

    const {pathname} = useLocation()
    const navigate = useNavigate()

    // only offer "Go back" when there is history inside the app to go back to
    const canGoBack = typeof window !== 'undefined' && window.history.state?.idx > 0

    return(
        <div className="flex flex-col items-center py-6 text-center sm:py-12">
            <div className="group relative w-full min-w-0 max-w-lg animate-rise motion-reduce:animate-none">
                {/* colour bloom behind the panel */}
                <span aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[1.25rem] bg-gradient-to-r from-orange-300/40 via-rose-300/40 to-fuchsia-300/40 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none sm:rounded-[1.75rem]" />

                <div className="relative flex min-w-0 flex-col items-center gap-3 overflow-hidden rounded-xl border border-white/60 bg-white/30 px-4 py-8 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 sm:gap-4 sm:rounded-2xl sm:px-10 sm:py-12 dark:border-white/10 dark:bg-white/5">

                    {/* big gradient 404 with an empty plate as the zero */}
                    <div aria-hidden="true" className="flex items-center gap-1 bg-gradient-to-br from-orange-400 via-rose-500 to-fuchsia-500 bg-clip-text text-7xl font-black leading-none tracking-tighter text-transparent select-none sm:gap-2 sm:text-9xl">
                        <span>4</span>
                        <span className="flex size-16 items-center justify-center rounded-full border border-white/70 bg-white/40 text-rose-500 shadow-[inset_0_1px_1px_white,0_8px_24px_rgba(244,63,94,0.25)] backdrop-blur-xl sm:size-28 dark:border-white/15 dark:bg-white/10 dark:text-rose-400 dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(244,63,94,0.3)]">
                            {/* plate with fork and knife */}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-9 sm:size-16">
                                <circle cx="12" cy="12" r="5.5" />
                                <circle cx="12" cy="12" r="2.75" strokeOpacity="0.5" />
                                <path d="M3 4v4a1.5 1.5 0 0 0 3 0V4M4.5 8v12" />
                                <path d="M21 20V4c-1.66 0-3 1.79-3 4v5h3" />
                            </svg>
                        </span>
                        <span>4</span>
                    </div>

                    <span className="mt-2 rounded-full border border-white/70 bg-white/40 px-3 py-0.5 text-xs font-semibold uppercase tracking-widest text-rose-600 shadow-lg shadow-rose-500/10 backdrop-blur-xl sm:text-sm dark:border-white/15 dark:bg-white/10 dark:text-rose-400">
                        Page not found
                    </span>

                    <h1 className="text-balance text-2xl font-extrabold tracking-tight text-rose-950 sm:text-4xl dark:text-rose-50">
                        This plate is empty
                    </h1>

                    <p className="min-w-0 text-balance text-sm font-medium text-rose-900/60 sm:text-base dark:text-rose-100/60">
                        We couldn't find anything cooking at
                    </p>
                    <code className="max-w-full truncate rounded-lg border border-white/60 bg-white/40 px-2.5 py-1 font-mono text-xs text-rose-900 sm:text-sm dark:border-white/10 dark:bg-white/5 dark:text-rose-100">
                        {pathname}
                    </code>

                    <div className="mt-3 flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
                        <Link to="/" className={primaryClass}>Find recipes</Link>
                        <Link to="/favourites" className={secondaryClass}>Your favourites</Link>
                        {canGoBack && (
                            <button type="button" onClick={() => navigate(-1)} className={secondaryClass}>Go back</button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )

}

export default NotFound
