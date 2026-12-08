import {useState,useEffect} from 'react'
import client from '../api/client.js'

export function useFetch(url){
    const [data,setData] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);

    

    useEffect(()=>{

        if(!url){
        setLoading(false)
        return
    } 

    setLoading(true);


        async function fetchUrl() {
            try{
                const response = await client.get(url)
                setData(response.data)
                setLoading(false)
            }catch(e){
                setError("Failed to load")
                setLoading(false)
            }


            
        }
        
        fetchUrl()
    },[url])

    return({data,loading,error})

}