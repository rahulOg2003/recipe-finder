import {useFetch} from '../hooks/useFetch'
import {searchUrl} from '../api/recipes'
import {useState} from'react'
import { useDebounce } from "../hooks/useDebounce";

function Home() {

    const [query,setQuery] = useState("")
    const debouncedQuery = useDebounce(query,400)
    const {data} = useFetch(debouncedQuery?searchUrl(debouncedQuery):null)
    

    
    

    // centred search hero: heading + field sit together as one block
    return(
        <div className="flex flex-col items-center gap-4 py-6 text-center sm:gap-6 sm:py-12">
            <h1 className="text-balance text-2xl font-extrabold tracking-tight text-rose-950 sm:text-4xl">Home</h1>

            {/* glass search field: the group lets the icon + glow react to focus */}
            <div className="group relative w-full min-w-0 max-w-xl">
                {/* soft colour bloom behind the glass, brightens on focus */}
                <span aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[1.25rem] bg-gradient-to-r from-orange-300/40 via-rose-300/40 to-fuchsia-300/40 opacity-0 blur-lg transition-opacity duration-500 group-focus-within:opacity-100 motion-reduce:transition-none sm:rounded-[1.75rem]" />

                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute left-3 top-1/2 size-[1.125rem] -translate-y-1/2 text-rose-900/40 transition-colors duration-300 group-focus-within:text-rose-600 sm:left-4 sm:size-5">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                </svg>

                <input
                    type='text'
                    placeholder='Search Recipes'
                    value={query}
                    onChange={(e)=>setQuery(e.target.value)}
                    className="relative w-full min-w-0 rounded-xl border border-white/60 bg-white/30 py-2.5 pl-10 pr-3 text-left text-base font-medium text-rose-950 shadow-lg shadow-rose-500/10 backdrop-blur-xl backdrop-saturate-150 transition duration-300 outline-none placeholder:font-normal placeholder:text-rose-900/40 hover:bg-white/40 focus:border-white/80 focus:bg-white/45 focus:shadow-xl focus:shadow-rose-500/20 motion-reduce:transition-none sm:rounded-2xl sm:py-3 sm:pl-12 sm:pr-4"
                />
            </div>

            <p className="min-h-5 break-words text-sm text-rose-900/60">{query}</p>
        </div>
    )
    
}

export default Home