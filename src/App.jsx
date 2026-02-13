import { useState } from "react";
// import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Collections from "./pages/Collections";
import Menu from "./pages/Menu";

function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/collections/:collectionId' element={<Collections />} />
                <Route path='/rest-menu/:restId' element={<Menu />} />
            </Routes>
        </>
    );
}

export default App;
