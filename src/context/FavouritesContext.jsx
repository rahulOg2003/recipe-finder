import {createContext,useContext,useState} from 'react'
import {useEffect} from 'react'

const FavouritesContext = createContext(null);

export function FavouritesProvider({children}){
    const[favourites,setFavourites] = useState(()=>{
        try{
            const saved = localStorage.getItem("favourites")
            return saved? JSON.parse(saved):[]
        }catch{
            return []
        }
    })

    useEffect(()=>{
        localStorage.setItem("favourites",JSON.stringify(favourites))
    },[favourites])



    function addFavourite(meal) {
      
        setFavourites(prev=>{
            if(!prev.some(item=> item.idMeal === meal.idMeal)) {
                return [...prev,meal]
            }else{
        return prev
      }}
        
    )
        
    }

    function removeFavourite(id) {
        setFavourites(prev=>prev.filter((favourite)=>favourite.idMeal !== id))
    }

    function isFavourite(id) {
        return favourites.some(item => item.idMeal === id)
        
    }

    return (
        <FavouritesContext.Provider value={{favourites,addFavourite,removeFavourite,isFavourite}}>
            {children}
        </FavouritesContext.Provider>
    )


}

export function useFavourites(){
    const context = useContext(FavouritesContext)
    if (!context) {
        throw new Error("useFavourites must be used inside FavouritesProvider")
    }
    return context
}