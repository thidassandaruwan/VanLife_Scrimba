import { Outlet } from "react-router";
import HostNavBar from "../components/host/HostNavBar";

function HostLayout(){
    return (
        <main className="main">
            <HostNavBar/>
            <Outlet/>
        </main>
    )
}

export default HostLayout;