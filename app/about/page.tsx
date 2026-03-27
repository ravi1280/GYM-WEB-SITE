import Header from "../components/Header";
import Footer from "../components/Footer";
import { Flame, Users, Trophy } from "lucide-react";

export default function About() {
    return (
        <>
            <Header />
            <main>
                <section className="about-hero">
                    <div className="container text-center">
                        <h1 className="hero-title-modern">
                            FITNESS <span className="text-highlight">BEYOND</span> LIMITS
                        </h1>
                    </div>
                </section>

                <section className="about-journey">
                    <div className="container journey-container">
                        <div className="journey-text">
                            <h2 className="section-title">THE <span className="text-highlight">JOURNEY</span></h2>
                            <p className="section-text">
                                Founded in the heart of Sri Lanka, FITTEX started as a small community of passionate fitness lovers.
                                Today, we have evolved into a premier destination for those demanding nothing but excellence in their training journey.
                            </p>
                            <p className="section-text">
                                We believe that true fitness is not just physical—it's mental, emotional, and social. Our elite facilities, world-class equipment, and highly vetted experts ensure that every member reaches their absolute peak potential in a supportive, high-energy atmosphere.
                            </p>
                        </div>
                        <div className="journey-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600" alt="Gym Facility" className="journey-img" />
                        </div>
                    </div>
                </section>

                <section className="core-values">
                    <div className="container text-center">
                        <span className="section-subtitle">WHAT DRIVES US</span>
                        <h2 className="section-title">OUR CORE <span className="text-highlight">VALUES</span></h2>

                        <div className="core-values-grid mt-50">
                            <div className="value-card">
                                <div className="value-icon"><Flame size={48} color="#d4f20f" /></div>
                                <h3>DEDICATION</h3>
                                <p>We are relentlessly committed to your goals and pushing past boundaries every day.</p>
                            </div>
                            <div className="value-card">
                                <div className="value-icon"><Users size={48} color="#d4f20f" /></div>
                                <h3>COMMUNITY</h3>
                                <p>You aren't just joining a gym; you are becoming part of an elite, supportive family.</p>
                            </div>
                            <div className="value-card">
                                <div className="value-icon"><Trophy size={48} color="#d4f20f" /></div>
                                <h3>EXCELLENCE</h3>
                                <p>From our equipment to our coaching staff, we accept nothing short of world-class.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
