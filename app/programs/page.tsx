import Header from "../components/Header";
import Footer from "../components/Footer";
import { Check } from "lucide-react";

export default function Programs() {
    return (
        <>
            <Header />
            <main>
                <section className="about-hero">
                    <div className="container text-center">
                        <h1 className="hero-title-modern">
                            ELITE <span className="text-highlight">PROGRAMS</span>
                        </h1>
                    </div>
                </section>

                <section className="programs-page-content" style={{ padding: '100px 0' }}>
                    <div className="container">
                        <div className="programs-grid-extended">
                            {/* Program 1: Bodybuilding */}
                            <div className="program-detail-card">
                                <div className="program-image-header">
                                    <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" alt="Bodybuilding" />
                                    <div className="program-tag">MOST POPULAR</div>
                                </div>
                                <div className="program-info-body">
                                    <h2 className="program-title">HYPERTPRHOPHY & <span className="text-highlight">BODYBUILDING</span></h2>
                                    <p className="program-description">
                                        Our signature muscle-building program designed by national champions. Focus on volume, intensity, and perfect form to sculpt your physique.
                                    </p>
                                    <ul className="program-features">
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Custom Workout Split</li>
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Weekly Progress Tracking</li>
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Nutritional Guidance</li>
                                    </ul>
                                    <button className="btn btn-primary mt-30">ENROLL NOW</button>
                                </div>
                            </div>

                            {/* Program 2: Strength & Power */}
                            <div className="program-detail-card">
                                <div className="program-image-header">
                                    <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800" alt="Strength Training" />
                                </div>
                                <div className="program-info-body">
                                    <h2 className="program-title">STRENGTH & <span className="text-highlight">POWERLIFTING</span></h2>
                                    <p className="program-description">
                                        Master the big three: Squat, Bench, and Deadlift. This program is for those who want to move heavy weight and build raw, functional power.
                                    </p>
                                    <ul className="program-features">
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Periodized Programming</li>
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Form Optimization</li>
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Competition Prep</li>
                                    </ul>
                                    <button className="btn btn-primary mt-30">ENROLL NOW</button>
                                </div>
                            </div>

                            {/* Program 3: Weight Loss */}
                            <div className="program-detail-card">
                                <div className="program-image-header">
                                    <img src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=800" alt="Cardio & Weight Loss" />
                                </div>
                                <div className="program-info-body">
                                    <h2 className="program-title">FAT LOSS & <span className="text-highlight">CONDITIONING</span></h2>
                                    <p className="program-description">
                                        A high-energy, cardio-focused program designed to torch calories and improve athletic conditioning through HIIT and steady-state work.
                                    </p>
                                    <ul className="program-features">
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Metabolic Training</li>
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Calorie Tracking</li>
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Lifestyle Coaching</li>
                                    </ul>
                                    <button className="btn btn-primary mt-30">ENROLL NOW</button>
                                </div>
                            </div>

                            {/* Program 4: Yoga & Mobility */}
                            <div className="program-detail-card">
                                <div className="program-image-header">
                                    <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" alt="Yoga & Mobility" />
                                </div>
                                <div className="program-info-body">
                                    <h2 className="program-title">MOBILITY & <span className="text-highlight">YOGA FLOW</span></h2>
                                    <p className="program-description">
                                        Focus on recovery and longevity. Improve your range of motion, reduce pain, and find mental clarity through guided movement.
                                    </p>
                                    <ul className="program-features">
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Flexibility Training</li>
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Stress Reduction</li>
                                        <li><span><Check size={14} className="text-highlight" style={{ display: 'inline', marginRight: '8px' }} /></span> Injury Prevention</li>
                                    </ul>
                                    <button className="btn btn-primary mt-30">ENROLL NOW</button>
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
