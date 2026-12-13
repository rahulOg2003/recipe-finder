import {Link,useParams} from 'react-router-dom'
import {useFetch} from '../hooks/useFetch'
import {recipeUrl} from '../api/recipes'
import { getIngredients } from '../utils/getIngredients'

import {useFavourites} from '../context/FavouritesContext'

// back link reused by every non-happy-path state, so you are never stuck
function BackLink() {
    return (
        <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/30 px-3 py-1.5 text-sm font-medium text-rose-900 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none hover:-translate-y-0.5 hover:bg-white/50 hover:text-rose-600 hover:shadow-xl hover:shadow-rose-500/20 focus-visible:border-white/90 focus-visible:bg-white/50 focus-visible:ring-2 focus-visible:ring-rose-400/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/15 dark:bg-white/5 dark:text-rose-100 dark:hover:bg-white/10 dark:hover:text-rose-400 dark:focus-visible:border-white/25 dark:focus-visible:bg-white/10"
        >
            ← Back to search
        </Link>
    )
}

// section shell: same glass card + bloom + heading pattern for every panel below the hero
function Panel({ icon, title, children, delay = "0ms" }) {
    return (
        <section
            style={{ animationDelay: delay }}
            className="group relative min-w-0 animate-rise motion-reduce:animate-none"
        >
            <span aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[1.25rem] bg-gradient-to-br from-orange-300/30 via-rose-300/30 to-fuchsia-300/30 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none sm:rounded-[1.75rem]" />
            <div className="relative min-w-0 rounded-xl border border-white/60 bg-white/30 p-4 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 sm:rounded-2xl sm:p-6 dark:border-white/10 dark:bg-white/5">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold tracking-tight text-rose-950 sm:text-xl dark:text-rose-50">
                    <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-300/60 via-rose-300/60 to-fuchsia-300/60 text-rose-900 shadow-inner shadow-white/40 dark:text-rose-100">
                        {icon}
                    </span>
                    {title}
                </h2>
                {children}
            </div>
        </section>
    )
}

function RecipeDetail() {

    const {id} = useParams()
    const {data,loading,error} = useFetch(recipeUrl(id))
    const recipe = data?.meals?.[0]
    // called before the early returns so the hook order never changes
    const {isFavourite,addFavourite,removeFavourite} = useFavourites()

    if(loading){
        return (
            <div role="status" aria-label="Loading recipe" className="mx-auto flex w-full max-w-3xl flex-col gap-4 animate-pulse motion-reduce:animate-none">
                <span className="block h-8 w-2/3 rounded-full bg-white/40 dark:bg-white/10" />
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/50 bg-white/25 shadow-lg shadow-rose-500/5 backdrop-blur-xl backdrop-saturate-150 sm:rounded-2xl sm:aspect-[16/9] dark:border-white/10 dark:bg-white/5">
                    <div className="size-full bg-gradient-to-br from-white/50 via-rose-200/40 to-fuchsia-200/40 dark:from-white/10 dark:via-rose-500/10 dark:to-fuchsia-500/10" />
                </div>
                <span className="block h-5 w-1/3 rounded-full bg-rose-900/10 dark:bg-white/10" />
                <span className="block h-4 w-full rounded-full bg-rose-900/10 dark:bg-white/10" />
                <span className="block h-4 w-5/6 rounded-full bg-rose-900/10 dark:bg-white/10" />
            </div>
        )
    }

    if(error){
        return (
            <div className="mx-auto flex w-full max-w-3xl min-w-0 flex-col items-center gap-3 py-10 text-center">
                <p role="alert" className="flex min-w-0 flex-wrap items-center justify-center gap-2 text-sm font-semibold text-rose-600 sm:text-base dark:text-rose-400">
                    <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/40 text-xs shadow-sm shadow-rose-500/20 backdrop-blur-xl dark:border-white/15 dark:bg-white/10">!</span>
                    <span className="min-w-0 break-words">{error}</span>
                </p>
                <BackLink />
            </div>
        )
    }

    if(!recipe){
        return (
            <div className="mx-auto flex w-full max-w-3xl min-w-0 flex-col items-center gap-3 py-10 text-center">
                <p className="text-sm font-medium text-rose-900/60 sm:text-base dark:text-rose-100/60">Recipe not found.</p>
                <BackLink />
            </div>
        )
    }

    const ingredients = getIngredients(recipe)
    const steps = recipe.strInstructions?.split(/\r?\n+/).filter(Boolean) ?? []
    const saved = isFavourite(recipe.idMeal)
    // store only what RecipeCard needs, so localStorage stays small
    const toggleFavourite = () => saved
        ? removeFavourite(recipe.idMeal)
        : addFavourite({idMeal: recipe.idMeal, strMeal: recipe.strMeal, strMealThumb: recipe.strMealThumb})

    return(
        <div className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-5 pb-8 sm:gap-7">

            <div className="animate-rise motion-reduce:animate-none">
                <BackLink />
            </div>

            {/* glass hero image with bloom, gradient overlay and title/tags */}
            <div className="group relative min-w-0 animate-rise motion-reduce:animate-none">
                <span aria-hidden="true" className="pointer-events-none absolute -inset-1.5 rounded-[1.5rem] bg-gradient-to-br from-orange-400/40 via-rose-400/40 to-fuchsia-400/40 opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-90 motion-reduce:transition-none sm:rounded-[2rem]" />

                <div className="relative min-w-0 overflow-hidden rounded-xl border border-white/60 bg-white/30 shadow-xl shadow-rose-500/15 backdrop-blur-xl backdrop-saturate-150 sm:rounded-2xl dark:border-white/10 dark:bg-white/5">
                    <div className="aspect-[4/3] w-full sm:aspect-[16/9]">
                        <img
                            src={recipe.strMealThumb}
                            alt={recipe.strMeal}
                            className="size-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                    </div>
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rose-950/70 via-rose-950/10 to-transparent" />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent" />

                    {/* glass heart pinned top-right, same look as the one on RecipeCard */}
                    <button
                        type="button"
                        onClick={toggleFavourite}
                        aria-label={saved ? "Remove from favourites" : "Add to favourites"}
                        aria-pressed={saved}
                        className={`absolute right-3 top-3 grid size-10 place-items-center rounded-full border text-xl leading-none shadow-lg backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none hover:scale-110 focus-visible:ring-2 focus-visible:ring-rose-400/60 active:animate-liquid motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:animate-none sm:right-4 sm:top-4 sm:size-12 sm:text-2xl ${
                            saved
                                ? "border-white/80 bg-white/60 text-rose-500 shadow-rose-500/30 dark:border-white/20 dark:bg-white/15 dark:text-rose-400"
                                : "border-white/60 bg-white/30 text-rose-900/70 shadow-rose-500/10 hover:bg-white/50 hover:text-rose-500 dark:border-white/10 dark:bg-white/5 dark:text-rose-100/70 dark:hover:bg-white/10 dark:hover:text-rose-400"
                        }`}
                    >
                        <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
                    </button>

                    <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-6">
                        <h1 className="min-w-0 text-balance break-words text-xl font-extrabold tracking-tight text-white drop-shadow-md sm:text-4xl">
                            {recipe.strMeal}
                        </h1>

                        <div className="flex flex-wrap items-center gap-1.5">
                            {recipe.strCategory && (
                                <span className="rounded-full border border-white/70 bg-white/25 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xl backdrop-saturate-150 sm:text-sm">
                                    {recipe.strCategory}
                                </span>
                            )}
                            {recipe.strArea && (
                                <span className="rounded-full border border-white/70 bg-white/25 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xl backdrop-saturate-150 sm:text-sm">
                                    {recipe.strArea}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {recipe.strYoutube && (
                <a
                    href={recipe.strYoutube}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex w-fit items-center gap-2 self-start rounded-full border border-white/70 bg-white/30 px-4 py-2 text-sm font-semibold text-rose-900 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none animate-rise hover:-translate-y-0.5 hover:bg-white/50 hover:text-rose-600 hover:shadow-xl hover:shadow-rose-500/20 focus-visible:border-white/90 focus-visible:bg-white/50 focus-visible:ring-2 focus-visible:ring-rose-400/60 motion-reduce:animate-none motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/15 dark:bg-white/5 dark:text-rose-100 dark:hover:bg-white/10 dark:hover:text-rose-400 dark:focus-visible:border-white/25 dark:focus-visible:bg-white/10"
                >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0 text-rose-500 transition-colors duration-300 group-hover:text-rose-600 dark:text-rose-400 dark:group-hover:text-rose-400">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch on YouTube
                </a>
            )}

            {/* ingredients: glass panel, pills reflow down to a single column at 360px */}
            <Panel
                delay="80ms"
                title="Ingredients"
                icon={
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                        <path d="M3 11h18M3 11a9 9 0 0 1 18 0M3 11v2a9 9 0 0 0 18 0v-2" />
                    </svg>
                }
            >
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {ingredients.map((ingredient) => (
                        <li
                            key={ingredient}
                            className="flex min-w-0 items-start gap-2 rounded-2xl border border-white/60 bg-white/40 px-3 py-1.5 text-sm font-medium text-rose-900 shadow-sm shadow-rose-500/5 backdrop-blur-xl backdrop-saturate-150 transition duration-300 hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-md hover:shadow-rose-500/15 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/10 dark:text-rose-100 dark:hover:bg-white/15"
                        >
                            <span aria-hidden="true" className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-rose-400/20 text-[10px] text-rose-600 dark:text-rose-400">
                                ✓
                            </span>
                            {/* wraps instead of truncating, so long measures stay readable at 360px */}
                            <span className="min-w-0 break-words">{ingredient}</span>
                        </li>
                    ))}
                </ul>
            </Panel>

            {/* instructions: numbered steps joined by a soft timeline */}
            <Panel
                delay="160ms"
                title="Instructions"
                icon={
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                        <path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                }
            >
                <ol className="flex flex-col">
                    {steps.map((step, i) => (
                        <li key={i} className="group relative flex min-w-0 gap-3 pb-5 last:pb-0">
                            {i < steps.length - 1 && (
                                <span aria-hidden="true" className="absolute left-3 top-7 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-rose-300/60 to-transparent sm:left-3.5" />
                            )}
                            <span className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border border-white/70 bg-gradient-to-br from-orange-200 via-rose-200 to-fuchsia-200 text-xs font-bold text-rose-700 shadow-sm shadow-rose-500/10 backdrop-saturate-150 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none sm:size-7 sm:text-sm dark:border-white/15 dark:text-rose-200 dark:from-orange-500/30 dark:via-rose-500/30 dark:to-fuchsia-500/30">
                                {i + 1}
                            </span>
                            <p className="min-w-0 pt-0.5 text-balance text-sm leading-relaxed text-rose-900/80 sm:text-base dark:text-rose-100/80">
                                {step}
                            </p>
                        </li>
                    ))}
                </ol>
            </Panel>

        </div>
    )

}

export default RecipeDetail
