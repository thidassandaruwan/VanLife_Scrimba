import { NavLink } from "react-router";

function NavBar({navLinks}){
    if (!navLinks){
        throw new Error("NavBar component expects a list of objects for navigation. Ex : [{text : 'Home', url : '/home', end : true}]")
    }

    return (
        <nav className="navbar">
            <ul className="nav-links">
                {
                    navLinks.map((navLink) => {
                        return (
                            <li key={navLink.url}>
                                <NavLink to={navLink.url} end={navLink.end}> {navLink.text} </NavLink>
                            </li>
                        )
                    })
                }
            </ul>
        </nav>
    )
}

export default NavBar;