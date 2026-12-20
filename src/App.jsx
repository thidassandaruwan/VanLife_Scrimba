import { Routes, Route } from "react-router";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CustomerLayout from "./layouts/CustomerLayout";
import VansPage from "./pages/vans/VansPage";
import VanDetailPage from "./pages/vans/VanDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import HostLayout from "./layouts/HostLayout";
import DashBoard from "./pages/host/Dashboard";
import Income from "./pages/host/Income";
import ListedVans from "./pages/host/ListedVans";
import Reviews from "./pages/host/Reviews";

function App(){
    return(
        <>
            <Routes>
                <Route element={<CustomerLayout/>}>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/about" element={<AboutPage/>}/>
                    <Route path="/vans" element={<VansPage/>}/>
                    <Route path="/vans/:id" element={<VanDetailPage/>}/>
                </Route>
                <Route path="/host" element={<HostLayout/>}>
                    <Route path="" element={<DashBoard/>}/>
                    <Route path="income" element={<Income/>}/>
                    <Route path="vans" element={<ListedVans/>}/>
                    <Route path="reviews" element={<Reviews/>}/>
                </Route>
                <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
        </>
    )
}

export default App;