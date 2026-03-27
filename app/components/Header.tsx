"use client";

import { useState } from "react";
import Link from "next/link";
import { Dumbbell, Search, Menu, X } from "lucide-react";

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="header">
            <div className="container header-container">
                <Link href="/" className="logo">
                    <span className="logo-icon"><Dumbbell size={24} /></span> FITTEX
                </Link>
                <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
                    <ul className="nav-list" onClick={() => setIsMobileMenuOpen(false)}>
                        <li><Link href="/">HOME</Link></li>
                        <li><Link href="/about">ABOUT US</Link></li>
                        <li><Link href="/programs">PROGRAMS</Link></li>
                        <li><Link href="/services">SERVICES</Link></li>
                        <li><Link href="/contact">CONTACT</Link></li>
                    </ul>
                </nav>
                <div className="header-actions">
                    <button className="btn btn-primary desktop-only">JOIN NOW &rarr;</button>
                    <button className="mobile-toggle" onClick={toggleMobileMenu} aria-label="Toggle mobile menu">
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </header>
    );
}
