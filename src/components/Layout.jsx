import{NavLink,Outlet} from 'react-router-dom'

function Layout() {

    return(
        <div>
            <header>
                <h1>FlavourHub</h1>
                <nav>
                    <NavLink to ="/" end className={({isActive}) => isActive ? "font-bold underline" : "text-gray-600"}>Home</NavLink>
                    <NavLink to ="/favourites" className={({isActive}) => isActive ? "font-bold underline" : "text-gray-600"} >Favourites</NavLink>
                </nav>
                
            </header>
            

            <main>
                <Outlet />
            </main>

            <footer>© 2026 Rahul</footer>

        </div>
    )
    
}

export default Layout
