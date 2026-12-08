import {useFetch} from '../hooks/useFetch'
import {searchUrl} from '../api/recipes'

function Home() {
    const {data} = useFetch(searchUrl("chicken"))
    

    return(
        <div>
            <h1>Home</h1>
        </div>
    )
    
}

export default Home