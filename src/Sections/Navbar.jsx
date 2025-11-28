import React, {useState} from 'react';
import {navLinks} from "../constants/index.js";


const NavItems = () => {
    return (
        //<ul className="nav-ul">{["Home", "About", "Projects", "Contact"].map( (item,index) => (<li key={index} className="nav-li"><a href="/" className="nav-li_a">{item}</a></li>))}
        //</ul>
        <ul className="nav-ul">
            {navLinks.map(({id, href, name}) => (
                <li key={id} className="nav-li">
                    <a href={href} className="nav-li_a" onClick={() => {}}>{name}</a></li>
            ))}
        </ul>
    )
};
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

const toggleMenu = () => {
   //setIsOpen(!isOpen); -> sometimes creates issues
    setIsOpen((prevIsOpen) => !prevIsOpen );
};
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/90">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center py-5 mx-auto c-space">
                    <a href="/" className="text-neutral-400 font-bold text-xl hover:text-white transition-colors">
                        Mehul
                    </a>
                    <button onClick={toggleMenu} className="text-neutral-400 hover:text-white focus:outline-none sm-hidden flex" aria-label="toggleMenu">
                        <img src={isOpen ? "assets/close.svg" : "assets/menu.svg"} alt="toggle" className="w-6 h-6" />
                    </button>

                    <nav className="flex relative hidden">
                        <NavItems />
                    </nav>

                </div>
            </div>
            <div className={`nav-sidebar sm:flex relative overflow-hidden ${isOpen ? 'max-h-screen' : 'max-h-0'} transition-all duration-300 ease-in-out`}>
                <nav className="mx-auto p-5">
                    <NavItems />
                </nav>
            </div>
        </header>
    )
}
export default Navbar;
