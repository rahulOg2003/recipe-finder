import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from 'react-router-dom'
import router from './router'
import {FavouritesProvider} from './context/FavouritesContext'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FavouritesProvider>
      <RouterProvider router={router}/>
    </FavouritesProvider>
    
  </StrictMode>
)
