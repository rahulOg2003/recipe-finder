import {Link} from 'react-router-dom'
import {useFavourites} from '../context/FavouritesContext'
import RecipeCard from '../components/RecipeCard'

// same grid as Home's results, so cards look identical on both tabs
const gridClass = "grid w-full min-w-0 grid-cols-1 gap-3 text-left sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"

function Favourites() {

    const {favourites} = useFavourites()
    const count = favourites.length

    return(
        <div className="flex flex-col items-center gap-4 py-6 text-center sm:gap-6 sm:py-12">
            {/* heading + glass count pill; wraps under each other at 360px if needed */}
            <div className="flex min-w-0 flex-wrap items-center justify-center gap-2 sm:gap-3">
                <h1 className="text-balance text-2xl font-extrabold tracking-tight text-rose-950 sm:text-4xl dark:text-rose-50">Your Favourites</h1>
                {count > 0 && (
                    <span className="rounded-full border border-white/70 bg-white/40 px-2.5 py-0.5 text-sm font-semibold text-rose-600 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 sm:px-3 sm:text-base dark:border-white/15 dark:bg-white/10 dark:text-rose-400">
                        {count} saved
                    </span>
                )}
            </div>

            {count === 0 ? (
                // glass empty-state panel with a way back to search
                <div className="group relative w-full min-w-0 max-w-md">
                    <span aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[1.25rem] bg-gradient-to-r from-orange-300/40 via-rose-300/40 to-fuchsia-300/40 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none sm:rounded-[1.75rem]" />

                    <div className="relative flex min-w-0 flex-col items-center gap-3 rounded-xl border border-white/60 bg-white/30 px-4 py-8 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 sm:gap-4 sm:rounded-2xl sm:px-8 sm:py-10 dark:border-white/10 dark:bg-white/5">
                        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full border border-white/70 bg-white/40 text-rose-500 shadow-lg shadow-rose-500/20 backdrop-blur-xl sm:size-14 dark:border-white/15 dark:bg-white/10 dark:text-rose-400">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 sm:size-7">
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                        </span>
                        <p className="text-base font-semibold text-rose-950 sm:text-lg dark:text-rose-50">No favourites yet</p>
                        <p className="min-w-0 text-balance text-sm font-medium text-rose-900/60 sm:text-base dark:text-rose-100/60">
                            Tap the heart on a recipe to save it here.
                        </p>
                        <Link
                            to="/"
                            className="mt-1 rounded-full border border-white/70 bg-white/30 px-4 py-2 text-sm font-medium text-rose-900 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none hover:-translate-y-0.5 hover:bg-white/50 hover:text-rose-600 hover:shadow-xl hover:shadow-rose-500/20 focus-visible:border-white/90 focus-visible:bg-white/50 focus-visible:ring-2 focus-visible:ring-rose-400/60 active:animate-liquid motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:animate-none sm:text-base dark:border-white/15 dark:bg-white/5 dark:text-rose-100 dark:hover:bg-white/10 dark:hover:text-rose-400 dark:focus-visible:border-white/25 dark:focus-visible:bg-white/10"
                        >
                            Find recipes
                        </Link>
                    </div>
                </div>
            ) : (
                <div className={gridClass}>
                    {favourites.map((meal)=>(
                        <RecipeCard key={meal.idMeal} meal={meal} />
                    ))}
                </div>
            )}
        </div>
    )

}

export default Favourites
