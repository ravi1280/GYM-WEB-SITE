"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="header">
            <div className="container header-container">
                <Link href="/" className="logo">
                    <span className="logo-icon">&#x1F4AA;</span> FITTEX
                </Link>
                <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
                    <ul className="nav-list" onClick={() => setIsMobileMenuOpen(false)}>
                        <li><Link href="/">HOME</Link></li>
                        <li><Link href="/about">ABOUT US</Link></li>
                        <li><Link href="/programs">PROGRAMS</Link></li>
                        <li><Link href="/services">SERVICES</Link></li>
                        <li><Link href="/#trainers">TRAINERS</Link></li>
                        <li><Link href="/#contact">CONTACT</Link></li>
                    </ul>
                </nav>
                <div className="header-actions">
                    <button className="search-btn">&#x1F50D;</button>
                    <button className="btn btn-primary desktop-only">JOIN NOW &rarr;</button>
                    <button className="mobile-toggle" onClick={toggleMobileMenu} aria-label="Toggle mobile menu">
                        {isMobileMenuOpen ? '\u2715' : '\u2630'}
                    </button>
                </div>
            </div>
        </header>
    );
}
