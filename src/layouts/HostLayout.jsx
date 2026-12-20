import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router";
import HostNavBar from "../components/host/HostNavBar";

function HostLayout(){
    return (
        <>
            <Header/>
            <main className="main">
                <HostNavBar/>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}

export default HostLayout;