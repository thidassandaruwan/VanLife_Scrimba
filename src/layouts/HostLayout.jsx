import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router";

function HostLayout(){
    return (
        <>
            <Header/>
            <Outlet/>
            <Footer/>
        </>
    )
}

export default HostLayout;