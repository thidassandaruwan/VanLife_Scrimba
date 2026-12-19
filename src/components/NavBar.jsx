import { NavLink } from "react-router";

function NavBar({navLinks}){
    return (
        <nav className="navbar">
            <ul className="nav-links">
                {
                    navLinks.map((navLink) => {
                        return (
                            <li>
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