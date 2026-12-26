import NavBar from "../NavBar";

function HostNavBar(){
    const navLinks = [
        {text : "Dashboard", url : "/host", end : true},
        {text : "Income", url : "/host/income", end : false},
        {text : "Vans", url : "/host/vans", end : false},
        {text : "Reviews", url : "/host/reviews", end : false}
    ]

    return <NavBar className={'hostNavbar'} navLinks={navLinks}/>
}

export default HostNavBar;