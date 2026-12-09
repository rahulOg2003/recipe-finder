import { Link } from "react-router-dom";

function RecipeCard({ meal }) {

    // group: the whole card is one hover/focus target, so the bloom,
    // image and title can all react together
    return (
        <div className="group relative min-w-0">

            {/* soft colour bloom behind the glass, brightens on hover/focus */}
            <span aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[1.25rem] bg-gradient-to-br from-orange-300/40 via-rose-300/40 to-fuchsia-300/40 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none sm:rounded-[1.5rem]" />

            <Link
                to={`/recipe/${meal.idMeal}`}
                className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-white/60 bg-white/30 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none hover:-translate-y-1 hover:bg-white/45 hover:shadow-xl hover:shadow-rose-500/20 focus-visible:border-white/80 focus-visible:bg-white/45 focus-visible:ring-2 focus-visible:ring-rose-400/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:rounded-2xl"
            >
                {/* fixed ratio keeps every card the same height, however long the name */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    {/* glass sheen along the top edge of the photo */}
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-rose-950/20" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:p-4">
                    <p className="line-clamp-2 text-balance text-sm font-semibold leading-snug tracking-tight text-rose-950 sm:text-base">
                        {meal.strMeal}
                    </p>
                    <span className="mt-auto text-xs font-medium text-rose-900/50 transition-colors duration-300 group-hover:text-rose-600 motion-reduce:transition-none">
                        View recipe →
                    </span>
                </div>
            </Link>
        </div>
    )

}

export default RecipeCard
