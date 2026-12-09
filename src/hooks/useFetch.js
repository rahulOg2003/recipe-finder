import {useState,useEffect} from 'react'
import client from '../api/client.js'

export function useFetch(url){
    const [data,setData] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);

    

    useEffect(()=>{

        if(!url){
        setLoading(false)
        setData(null)
        return
    } 

    setLoading(true);
    setError(null)

    let ignore = false


        async function fetchUrl() {
            try{
                const response = await client.get(url)
                if(!ignore){
                    setData(response.data)
                    setLoading(false)
                }
                
            }catch(e){
                if(!ignore){
                    setError("Failed to load")
                    setLoading(false)
                }
                
            }


            
        }
        
        fetchUrl()
        return () => { ignore = true }
    },[url])

    return({data,loading,error})

}