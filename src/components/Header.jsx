import { Link } from "react-router";
import NavBar from "./NavBar";

function Header(){

    const navLinks = [
        {text : "Host", url : "/host", end : false},
        {text : "Vans", url : "/vans", end : false},
        {text : "About", url : "/about", end : false}
    ]
    
    return (
        <header className="header">
            <Link to="/" className="logo-text"> #VANLIFE </Link>
            <NavBar navLinks={navLinks}/>            
        </header>
    )
}

export default Header;