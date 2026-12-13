import {NavLink} from "react-router";

function Header(){
    return (
        <header className="header">
            <nav className="navbar">
                <NavLink to="/" className="logo-text"> #VANLIFE </NavLink>

                <ul className="nav-links">
                    <li>
                        <NavLink to="/about"> About </NavLink>
                    </li>
                    <li>
                        <NavLink to="vans"> Vans </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;