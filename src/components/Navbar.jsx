import { useState } from "react";
import { Link } from "react-router-dom";


export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="navbar">
            <div className="navbar-container">

                <Link to="/" className="navbar-brand">
                    <div className="dot"></div>
                    <span>Inventory</span>
                </Link>

                <div
                    className="menu-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    ☰
                </div>

                <div className={`navbar-links ${isOpen ? "active" : ""}`}>
                    <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
                        Home
                    </Link>

                    <Link to="/addproduct" className="nav-link" onClick={() => setIsOpen(false)}>
                        Add Product
                    </Link>

                    <Link to="/view" className="nav-link" onClick={() => setIsOpen(false)}>
                        View Products
                    </Link>
                </div>

            </div>
        </div>
    );
}