import { Routes, Route } from "react-router";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import VansPage from "./pages/VansPage";
import VanDetailPage from "./pages/VanDetailPage";

function App(){
    return(
        <>
            <Header/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/about" element={<AboutPage/>}/>
                <Route path="/vans" element={<VansPage/>}/>
                <Route path="/vans/:id" element={<VanDetailPage/>}/>
            </Routes>
            <Footer/>
        </>
    )
}

export default App;