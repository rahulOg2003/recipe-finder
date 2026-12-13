import {useFetch} from '../hooks/useFetch'
import {searchUrl,categoryUrl} from '../api/recipes'
import {useState,useRef,useEffect} from'react'
import { useDebounce } from "../hooks/useDebounce";
import RecipeCard from '../components/RecipeCard'
import CategoryList from '../components/CategoryList'
import{ useSearchParams} from 'react-router-dom'

// one quiet line of text, the only thing the states say in their own voice
function StateNote({ tone = "neutral", children }) {
    return (
        <p className={`min-w-0 text-balance text-sm font-medium sm:text-base ${tone === "error" ? "text-rose-600 dark:text-rose-400" : "text-rose-900/60 dark:text-rose-100/60"}`}>
            {children}
        </p>
    )
}

// same grid as the results, so loading does not shift the layout
const gridClass = "grid w-full min-w-0 grid-cols-1 gap-3 text-left sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"

function Home() {

    const [query,setQuery] = useState("")
    const debouncedQuery = useDebounce(query,300)
    const [searchParams,setSearchParams] = useSearchParams()

    const category = searchParams.get("category")

    let url = null
    if(debouncedQuery) {
        url = searchUrl(debouncedQuery)
    }else if (category) {
        url = categoryUrl(category)
    }

    const {data,loading,error} = useFetch(url)
    const inputRef = useRef(null)
    

    function selectCategory(name) {
        if(name===category){
            setSearchParams({})
            
        }else{
            setQuery("")
            setSearchParams({ category: name })
        }
    }

    useEffect(()=>{
        inputRef.current.focus()
    },[])

    //Making Screen situations

    let content

    if(!debouncedQuery && !category){
        // nothing to show until there is a search
        content = (<StateNote>Search for a dish or pick a category to start</StateNote>)
    }else if (loading) {
        // skeleton cards in the shape of the real ones
        content = (
            <div role="status" aria-label="Loading recipes" className={`${gridClass} animate-pulse motion-reduce:animate-none`}>
                {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} aria-hidden="true" className="min-w-0 overflow-hidden rounded-xl border border-white/50 bg-white/25 shadow-lg shadow-rose-500/5 backdrop-blur-xl backdrop-saturate-150 sm:rounded-2xl dark:border-white/10 dark:bg-white/5">
                        <div className="aspect-[4/3] w-full bg-gradient-to-br from-white/50 via-rose-200/40 to-fuchsia-200/40 dark:from-white/10 dark:via-rose-500/10 dark:to-fuchsia-500/10" />
                        <div className="flex flex-col gap-2 p-3 sm:p-4">
                            <span className="block h-3 w-4/5 rounded-full bg-rose-900/10 dark:bg-white/10" />
                            <span className="block h-3 w-2/5 rounded-full bg-rose-900/10 dark:bg-white/10" />
                        </div>
                    </div>
                ))}
            </div>
        )
    }else if(error){
        content = (
            <div className="flex w-full min-w-0 flex-col items-center gap-2 text-center">
                {/* the message wraps instead of widening the column at 360px */}
                <p role="alert" className="flex min-w-0 flex-wrap items-center justify-center gap-2 text-sm font-semibold text-rose-600 sm:text-base dark:text-rose-400">
                    <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/40 text-xs shadow-sm shadow-rose-500/20 backdrop-blur-xl dark:border-white/15 dark:bg-white/10">!</span>
                    <span className="min-w-0 break-words">{error}</span>
                </p>
                <StateNote>Check your connection, then search again.</StateNote>
            </div>
        )
    }else if(!data?.meals){
        content = (
            <div className="flex w-full min-w-0 flex-col items-center gap-3 text-center">
                <StateNote>
                    Nothing matched “<span className="break-words font-semibold text-rose-900/80 dark:text-rose-100/80">{debouncedQuery || category}</span>”. Try another search
                </StateNote>
            </div>
        )
    }else{
        content = (
            <div className={gridClass}>
               {data.meals.map((meal) => (
                <RecipeCard key={meal.idMeal} meal={meal} />
            ))} 
            </div>
        )
    }

    // centred search hero: heading + field sit together as one block
    return(
        <div className="flex flex-col items-center gap-4 py-6 text-center sm:gap-6 sm:py-12">
            
            <h1 className="text-balance text-2xl font-extrabold tracking-tight text-rose-950 sm:text-4xl dark:text-rose-50">Home</h1>

            {/* glass search field: the group lets the icon + glow react to focus */}
            <div className="group relative w-full min-w-0 max-w-xl">
                {/* soft colour bloom behind the glass, brightens on focus */}
                <span aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[1.25rem] bg-gradient-to-r from-orange-300/40 via-rose-300/40 to-fuchsia-300/40 opacity-0 blur-lg transition-opacity duration-500 group-focus-within:opacity-100 motion-reduce:transition-none sm:rounded-[1.75rem]" />

                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute left-3 top-1/2 size-[1.125rem] -translate-y-1/2 text-rose-900/40 transition-colors duration-300 group-focus-within:text-rose-600 sm:left-4 sm:size-5 dark:text-rose-100/40 dark:group-focus-within:text-rose-400">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                </svg>

                <input
                    ref={inputRef}
                    type='text'
                    placeholder='Search Recipes'
                    value={query}
                    onChange={(e)=>{setQuery(e.target.value)
                        setSearchParams({})}
                    }
                    className="relative w-full min-w-0 rounded-xl border border-white/60 bg-white/30 py-2.5 pl-10 pr-3 text-left text-base font-medium text-rose-950 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none placeholder:font-normal placeholder:text-rose-900/40 hover:bg-white/40 focus:border-white/80 focus:bg-white/45 focus:shadow-xl focus:shadow-rose-500/20 motion-reduce:transition-none sm:rounded-2xl sm:py-3 sm:pl-12 sm:pr-4 dark:border-white/10 dark:bg-white/5 dark:text-rose-50 dark:placeholder:text-rose-100/40 dark:hover:bg-white/10 dark:focus:border-white/20 dark:focus:bg-white/10"
                />
            </div>

            <CategoryList selected={category} onSelect={selectCategory}/>


            {content}
        </div>
    )
    
}

export default Home
