import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router";

function SiteLayout(){
    return (
        <>
            <Header/>
            <Outlet/>
            <Footer/>
        </>
    )
}

export default SiteLayout;