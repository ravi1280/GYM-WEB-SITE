import Header from "../components/Header";
import Footer from "../components/Footer";
import { Monitor, Dumbbell, Apple, Flower2, Zap, Activity } from "lucide-react";

export default function Services() {
    return (
        <>
            <Header />
            <main>
                <section className="about-hero">
                    <div className="container text-center">
                        <h1 className="hero-title-modern">
                            PREMIUM <span className="text-highlight">SERVICES</span>
                        </h1>
                    </div>
                </section>

                <section className="services" style={{ paddingTop: '80px', paddingBottom: '120px' }}>
                    <div className="container">
                        <div className="services-header">
                            <div>
                                <span className="section-subtitle">OUR PROGRAMS</span>
                                <h2 className="section-title">CHOOSE YOUR <span className="text-highlight">PATH</span></h2>
                            </div>
                            <p className="section-text" style={{ maxWidth: '500px' }}>
                                FITTEX provides top-tier facilities, elite coaching, and a wide variety of disciplines to ensure you crush your fitness goals.
                            </p>
                        </div>

                        <div className="services-grid mt-50">
                            {/* Service 1 */}
                            <div className="service-card card-1">
                                <div className="card-overlay"></div>
                                <div className="service-content">
                                    <div className="service-icon"><Monitor size={48} color="#d4f20f" /></div>
                                    <h3 className="service-title">ONLINE PERSONAL TRAINING</h3>
                                    <p className="service-desc">Get customized workout plans and nutritional guidance tailored to your specific goals, wherever you are in the world.</p>
                                    <a href="#" className="service-link">LEARN MORE &rarr;</a>
                                </div>
                            </div>
                            {/* Service 2 */}
                            <div className="service-card card-2">
                                <div className="card-overlay"></div>
                                <div className="service-content">
                                    <div className="service-icon"><Dumbbell size={48} color="#d4f20f" /></div>
                                    <h3 className="service-title">FUNCTIONAL FITNESS</h3>
                                    <p className="service-desc">Train your body for real-life movements. Build core strength, agility, and endurance with our high-intensity functional classes.</p>
                                    <a href="#" className="service-link">LEARN MORE &rarr;</a>
                                </div>
                            </div>
                            {/* Service 3 */}
                            <div className="service-card card-3">
                                <div className="card-overlay"></div>
                                <div className="service-content">
                                    <div className="service-icon"><Apple size={48} color="#d4f20f" /></div>
                                    <h3 className="service-title">WEIGHT LOSS COACHING</h3>
                                    <p className="service-desc">A combination of strategic cardiovascular training and expert nutritional tracking to help you shed fat efficiently and sustainably.</p>
                                    <a href="#" className="service-link">LEARN MORE &rarr;</a>
                                </div>
                            </div>

                            {/* Service 4 */}
                            <div className="service-card card-4">
                                <div className="card-overlay"></div>
                                <div className="service-content">
                                    <div className="service-icon"><Flower2 size={48} color="#d4f20f" /></div>
                                    <h3 className="service-title">YOGA & MOBILITY</h3>
                                    <p className="service-desc">Enhance your flexibility, reduce stress, and improve your mind-body connection with our immersive weekly yoga sessions.</p>
                                    <a href="#" className="service-link">LEARN MORE &rarr;</a>
                                </div>
                            </div>
                            {/* Service 5 */}
                            <div className="service-card card-5">
                                <div className="card-overlay"></div>
                                <div className="service-content">
                                    <div className="service-icon"><Zap size={48} color="#d4f20f" /></div>
                                    <h3 className="service-title">HIIT BOOTCAMPS</h3>
                                    <p className="service-desc">Burn maximum colories in minimal time with our intense cardio-driven bootcamp training environments.</p>
                                    <a href="#" className="service-link">LEARN MORE &rarr;</a>
                                </div>
                            </div>
                            {/* Service 6 */}
                            <div className="service-card card-6">
                                <div className="card-overlay"></div>
                                <div className="service-content">
                                    <div className="service-icon"><Activity size={48} color="#d4f20f" /></div>
                                    <h3 className="service-title">MUSCLE RECOVERY</h3>
                                    <p className="service-desc">Access our premium saunas, cold plunges, and sports massage therapists to accelerate your post-workout recovery.</p>
                                    <a href="#" className="service-link">LEARN MORE &rarr;</a>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
