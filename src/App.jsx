import { Routes, Route } from "react-router";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CustomerLayout from "./layouts/CustomerLayout";
import VansPage from "./pages/vans/VansPage";
import VanDetailPage from "./pages/vans/VanDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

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
                <Route path="/404-test" element={<NotFoundPage/>}/>
            </Routes>
        </>
    )
}

export default App;