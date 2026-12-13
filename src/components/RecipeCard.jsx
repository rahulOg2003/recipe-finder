import { Link } from "react-router-dom";
import {useFavourites} from '../context/FavouritesContext'

function RecipeCard({ meal }) {

    const{isFavourite,addFavourite,removeFavourite} = useFavourites()

    const saved = isFavourite(meal.idMeal)


    return (
        <div className="group relative isolate min-w-0">
            {/* isolate keeps the heart's z-10 inside the card, so it scrolls under the sticky header */}

            
            <span aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[1.25rem] bg-gradient-to-br from-orange-300/40 via-rose-300/40 to-fuchsia-300/40 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none sm:rounded-[1.5rem]" />

            <Link
                to={`/recipe/${meal.idMeal}`}
                className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-white/60 bg-white/30 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none hover:-translate-y-1 hover:bg-white/45 hover:shadow-xl hover:shadow-rose-500/20 focus-visible:border-white/80 focus-visible:bg-white/45 focus-visible:ring-2 focus-visible:ring-rose-400/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:rounded-2xl dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:focus-visible:border-white/20 dark:focus-visible:bg-white/10"
            >
                
                
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-rose-950/20" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:p-4">
                    <p className="line-clamp-2 text-balance text-sm font-semibold leading-snug tracking-tight text-rose-950 sm:text-base dark:text-rose-50">
                        {meal.strMeal}
                    </p>
                    <span className="mt-auto text-xs font-medium text-rose-900/50 transition-colors duration-300 group-hover:text-rose-600 motion-reduce:transition-none dark:text-rose-100/50 dark:group-hover:text-rose-400">
                        View recipe →
                    </span>
                </div>
            </Link>
            {/* glass heart pinned over the photo; sits outside the Link so it never navigates */}
            <button
                type="button"
                onClick={() => saved ? removeFavourite(meal.idMeal) : addFavourite(meal)}
                aria-label={saved ? "Remove from favourites" : "Add to favourites"}
                aria-pressed={saved}
                className={`absolute right-2 top-2 z-10 grid size-10 place-items-center rounded-full border text-xl leading-none shadow-lg backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none hover:scale-110 focus-visible:ring-2 focus-visible:ring-rose-400/60 active:animate-liquid motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:animate-none sm:right-3 sm:top-3 ${
                    saved
                        ? "border-white/80 bg-white/60 text-rose-500 shadow-rose-500/30 dark:border-white/20 dark:bg-white/15 dark:text-rose-400"
                        : "border-white/60 bg-white/30 text-rose-900/70 shadow-rose-500/10 hover:bg-white/50 hover:text-rose-500 dark:border-white/10 dark:bg-white/5 dark:text-rose-100/70 dark:hover:bg-white/10 dark:hover:text-rose-400"
                }`}
            >
                <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
            </button>
        </div>
    )

}

export default RecipeCard
