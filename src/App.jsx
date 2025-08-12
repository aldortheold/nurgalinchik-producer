import { useState, useEffect }from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Music from './Music';
import Inspirations from './Inspirations';
import Contact from './Contact';

const currentLink = {
    backgroundColor: "var(--link-selected-bg)",
    color: "var(--link-hover-color)"
}

function App() {

    const [page, setPage] = useState("/");
    const [openMenu, setOpenMenu] = useState(false);
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        window.addEventListener("resize", () => setWidth(window.innerWidth));
        return () =>  { window.removeEventListener("resize", () => setWidth(window.innerWidth)) }
    }, []);

    return (
        <BrowserRouter>
            <div className="app">
                {width >= 600 ?
                <nav className="menu">
                    <Link to="/" style={ page === "/" ? currentLink : {} }>About Me</Link>
                    <Link to="/music" style={ page === "/music" ? currentLink : {} }>Music</Link>
                    <Link to="/inspirations" style={ page === "/inspirations" ? currentLink : {} }>Inspirations</Link>
                    <Link to="/contact" style={ page === "/contact" ? currentLink : {} }>Contact Me</Link>
                </nav> : <>
                <nav className="mobile-nav">
                    <button
                        className={`hamburger ${openMenu ? "active" : ""}`}
                        onClick={() => setOpenMenu(!openMenu)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    <div className={`menu-panel ${openMenu ? "show" : ""}`}>
                        <Link to="/" style={page === "/" ? currentLink : {}} onClick={() => setOpenMenu(false)}>About Me</Link>
                        <Link to="/music" style={page === "/music" ? currentLink : {}} onClick={() => setOpenMenu(false)}>Music</Link>
                        <Link to="/inspirations" style={page === "/inspirations" ? currentLink : {}} onClick={() => setOpenMenu(false)}>Inspirations</Link>
                        <Link to="/contact" style={page === "/contact" ? currentLink : {}} onClick={() => setOpenMenu(false)}>Contact Me</Link>
                    </div>
                </nav></>}
                <Routes>
                    <Route index element={<Home setPage={setPage} />} />
                    <Route path="/music" element={<Music setPage={setPage} />} />
                    <Route path="/inspirations" element={<Inspirations setPage={setPage} />} />
                    <Route path="/contact" element={<Contact setPage={setPage} />} />
                </Routes>
            </div>
            <footer style={
                page === "/contact" ? {
                    position: "absolute",
                    bottom: "15px",
                    left: "50%",
                    transform: "translate(-50%, 0)",
                } : {}
            }>© Nurgali Ernist, 2025. Made by <a href="https://kwork.ru/user/aldortheold">Andrew Aldor</a></footer>
        </BrowserRouter>
    )
}

export default App
