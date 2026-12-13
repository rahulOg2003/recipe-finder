import {useFetch} from '../hooks/useFetch'
import {categoriesUrl} from '../api/recipes'



function CategoryList({selected,onSelect}) {

    const {data,loading,error} = useFetch(categoriesUrl())

    let body

    if(loading){
        body = <p className="rounded-xl border border-white/60 bg-white/30 px-4 py-3 text-sm text-rose-900/50 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 motion-safe:animate-pulse sm:rounded-2xl dark:border-white/10 dark:bg-white/5 dark:text-rose-100/50">Loading Categories</p>
    }else if(error){
        body = <p className="rounded-xl border border-white/60 bg-white/30 px-4 py-3 text-sm text-rose-600 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 sm:rounded-2xl dark:border-white/10 dark:bg-white/5 dark:text-rose-400">Failed to load categories</p>
    }else{
        // below sm: one swipeable row; sm and up: wrapped, centred pills.
        // justify-center only from sm, so the first chip is never clipped in the scroll strip
        body = (
            <div className="flex w-full min-w-0 snap-x snap-mandatory scroll-px-1 gap-2 overflow-x-auto overscroll-x-contain px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:overflow-visible sm:snap-none">
                {data?.categories?.map((category)=>(
                    <button type="button" key={category.idCategory} onClick={()=>onSelect(category.strCategory)} aria-pressed={selected === category.strCategory} className="shrink-0 snap-start whitespace-nowrap rounded-full border border-white/60 bg-white/30 px-3.5 py-1.5 text-sm font-medium text-rose-950 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition hover:bg-white/45 hover:text-rose-600 hover:shadow-xl hover:shadow-rose-500/20 focus-visible:bg-white/45 focus-visible:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 sm:px-4 sm:py-2 aria-pressed:border-white/80 aria-pressed:bg-rose-500/80 aria-pressed:font-semibold aria-pressed:text-white aria-pressed:shadow-xl aria-pressed:shadow-rose-500/40 aria-pressed:ring-2 aria-pressed:ring-white/60 aria-pressed:hover:bg-rose-500/90 aria-pressed:hover:text-white aria-pressed:focus-visible:bg-rose-500/90 aria-pressed:focus-visible:text-white dark:border-white/10 dark:bg-white/5 dark:text-rose-50 dark:hover:bg-white/10 dark:hover:text-rose-400 dark:focus-visible:bg-white/10 dark:focus-visible:text-rose-400 dark:aria-pressed:border-white/30">{category.strCategory}</button>
                ))}
            </div>
        )
    }

    // w-full + min-w-0 keep the section inside the viewport even though Home centres its children
    return(
        <section aria-labelledby="categories-heading" className="flex w-full min-w-0 max-w-3xl flex-col gap-2 sm:gap-3">
            <h2 id="categories-heading" className="text-lg font-bold tracking-tight text-rose-950 sm:text-2xl dark:text-rose-50">Categories</h2>
            {body}
        </section>
    )
}



export default CategoryList
