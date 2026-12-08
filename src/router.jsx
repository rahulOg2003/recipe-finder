import{createBrowserRouter} from 'react-router-dom'
import Home from './pages/Home'
import Favourites from './pages/Favourites'
import Layout from './components/Layout'
import RecipeDetail from './pages/RecipeDetail'
import NotFound from './pages/NotFound'


const router = createBrowserRouter([
    {
        path:'/', element:<Layout />,
        children:[
            {index:true , element:<Home/>},
            {path:'Favourites' , element:<Favourites/>},
            {path:'recipe/:id', element:<RecipeDetail/>},
            {path:'*', element:<NotFound/>},

        ]
    }
])

export default router

