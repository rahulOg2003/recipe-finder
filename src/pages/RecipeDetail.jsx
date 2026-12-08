import {useParams} from 'react-router-dom'
function RecipeDetail() {

    const {id} = useParams()

    return(
        <div>
            <h1>Recipe {id}</h1>
        </div>
    )
    
}

export default RecipeDetail