import { IoIosMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";
import {Link} from 'react-router-dom'

import './index.css'

const NAV_ITEMS = [
    {name : "Home", type: "route", to : "/"},
    {name : "About", type: "anchor", href : "#about"},
    {name : "View", type: "route", to : "/view"},
]

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const handleNavClick = (item) => {
        setMenuOpen(false);
        if (item.type === "anchor") {
            const el = document.querySelector(item.href);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <nav className='navbar'>
            <h1>Doctors</h1>
            <div className="nav-items">
                {NAV_ITEMS.map(item => 
                    item.type === "route" ? (
                    <Link to = {item.to} key = {item.name} className="nav-link" onClick={() => handleNavClick(item)}>{item.name}</Link>
                    ) : (
                        <a href = {item.href} key = {item.name} className="nav-link" onClick = {e => {
                            e.preventDefault();
                            handleNavClick(item);
                        }}>{item.name}</a>
                    )
                )}
            </div>
            {!menuOpen && (
                <IoIosMenu className="menu-icon" onClick = {() => setMenuOpen(true)}/>
            )}
            {menuOpen && (
                <div className="mobile-menu">
                    <IoMdClose className="menu-icon" onClick = {() => setMenuOpen(false)}/>
                    <div className="mobile-nav-items">
                        {NAV_ITEMS.map(item => 
                            item.type === "route" ? (
                            <Link 
                                to = {item.to} 
                                key = {item.name} 
                                className="nav-link"
                                onClick={() => setMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                            ) : (
                                <a href = {item.href} key = {item.name} className="nav-link" onClick = {e => {
                                    e.preventDefault();
                                    handleNavClick(item);
                                }}>{item.name}</a>
                            )
                        )}
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar