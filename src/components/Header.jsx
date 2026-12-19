import { Link, useLocation } from "react-router";
import NavBar from "./NavBar";

function Header(){
    const location = useLocation();
    const isHostPath = (location.pathname === "/host") || (location.pathname.startsWith("/host/"));

    const navLinks = [
        {text : "Vans", url : "/vans", end : false},
        {text : "About", url : "/about", end : false}
    ]

    if (isHostPath){
        navLinks.unshift({text : "Host", url : "/host", end : false});
    }

    return (
        <header className="header">
            <Link to="/" className="logo-text"> #VANLIFE </Link>
            <NavBar navLinks={navLinks}/>            
        </header>
    )
}

export default Header;