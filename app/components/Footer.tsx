import Link from "next/link";
import { Dumbbell } from "lucide-react";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-col">
                    <Link href="/" className="logo">
                        <span className="logo-icon"><Dumbbell size={24} /></span> FITTEX
                    </Link>
                    <p className="footer-text mt-15">Providing world-class fitness experiences across Sri Lanka with state-of-the-art equipment and expert guidance.</p>
                </div>
                <div className="footer-col">
                    <h4 className="footer-title">LET&apos;S GET STARTED!</h4>
                    <p className="footer-text">Don&apos;t wait, start transforming your life today!</p>
                    <div style={{ marginTop: '20px' }}>
                        <button className="btn btn-primary">JOIN FITTEX NOW &rarr;</button>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; 2026 FITTEX SRI LANKA. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
