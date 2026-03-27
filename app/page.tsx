"use client";

import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Flame, Dumbbell, Users, Trophy, Check, Phone, ArrowUpRight, ArrowRight, Play } from "lucide-react";

export default function Home() {
    return (
        <>
            <Header />

            <main>
                {/* Hero Section */}
                <section id="home" className="hero">
                    <div className="hero-bg"></div>
                    <div className="container modern-hero">
                        <div className="hero-text-content">
                            <span className="hero-badge">FITNESS REIMAGINED</span>
                            <h1 className="hero-title-modern">
                                SCULPT YOUR <span className="text-highlight">BODY</span>,<br />
                                ELEVATE YOUR <span className="text-highlight">SPIRIT</span>
                            </h1>
                            <p className="hero-subtitle">
                                Join the elite community of fitness enthusiasts in Sri Lanka.
                                Experience world-class equipment, expert trainers, and a motivating atmosphere.
                            </p>
                            <div className="hero-cta-modern">
                                <button className="btn btn-primary btn-lg">JOIN FITTEX NOW <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px' }} /></button>
                                <button className="btn btn-outline btn-lg">WATCH VIDEO <Play size={16} fill="white" style={{ display: 'inline', marginLeft: '8px' }} /></button>
                            </div>
                            <div className="hero-metrics">
                                <div className="metric">
                                    <span className="metric-value">10k+</span>
                                    <span className="metric-label">ACTIVE MEMBERS</span>
                                </div>
                                <div className="metric-divider"></div>
                                <div className="metric">
                                    <span className="metric-value">50+</span>
                                    <span className="metric-label">EXPERT TRAINERS</span>
                                </div>
                                <div className="metric-divider"></div>
                                <div className="metric">
                                    <span className="metric-value">24/7</span>
                                    <span className="metric-label">PREMIUM ACCESS</span>
                                </div>
                            </div>
                        </div>
                        <div className="hero-visual-content">
                            <div className="main-image-wrapper">
                                <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800"
                                    alt="Bodybuilder" className="hero-modern-img" />

                                <div className="glass-card absolute-card-1">
                                    <span className="badge-icon"><Flame size={20} fill="black" /></span>
                                    <div className="glass-text">
                                        <strong>580 Kcal</strong><br /><span>Burned today</span>
                                    </div>
                                </div>

                                <div className="glass-card absolute-card-2">
                                    <span className="badge-icon"><Dumbbell size={20} fill="black" /></span>
                                    <div className="glass-text">
                                        <strong>20 Poses</strong><br /><span>Completed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section id="stats" className="stats">
                    <div className="container stats-container">
                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <span className="stat-icon"><Users size={28} /></span>
                            </div>
                            <div className="stat-info">
                                <h3 className="stat-title">HAPPY ISLANDWIDE<br />CUSTOMERS</h3>
                                <span className="stat-number">850<span className="text-highlight">%</span></span>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <span className="stat-icon"><Dumbbell size={28} /></span>
                            </div>
                            <div className="stat-info">
                                <h3 className="stat-title">ADVANCED GYM<br />EQUIPMENTS</h3>
                                <span className="stat-number">920<span className="text-highlight">%</span></span>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <span className="stat-icon"><Trophy size={28} /></span>
                            </div>
                            <div className="stat-info">
                                <h3 className="stat-title">QUALIFIED EXPERT<br />TRAINERS</h3>
                                <span className="stat-number">990<span className="text-highlight">%</span></span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className="about">
                    <div className="container about-container">
                        <div className="about-images">
                            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
                                className="img-main" alt="About Gym 1" />
                            <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=400&auto=format&fit=crop"
                                className="img-overlay" alt="About Gym 2" />
                            <div className="play-btn">
                                <span className="play-icon"><Play size={32} fill="black" /></span>
                            </div>
                            <div className="experience-badge">
                                <span className="exp-number">25<span className="text-highlight">+</span></span>
                                <span className="exp-text">YEARS OF FITNESS<br />EXPERIENCE</span>
                            </div>
                        </div>
                        <div className="about-content">
                            <span className="section-subtitle">ABOUT COMPANY</span>
                            <h2 className="section-title">DEDICATED TO<br />IGNITING YOUR<br /><span className="text-highlight">FITNESS HEALTH</span></h2>
                            <p className="section-text">Quam elementum nullam quas duis, natus tempus, sunt habitasse sunt beatae!
                                Aptent enim dolorem aliquet saepe aliquam donec. Dignissimos voluptatum officia dolorem.</p>
                            <ul className="about-features">
                                <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> MODERN FACILITIES</li>
                                <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> EXPERT TEAM</li>
                                <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> DIVERSE OFFERING</li>
                                <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> FITNESS FOCUS</li>
                            </ul>
                            <Link href="/about" className="btn btn-primary">MORE ABOUT US <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px' }} /></Link>
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="services">
                    <div className="container">
                        <div className="services-header">
                            <div className="sh-left">
                                <span className="section-subtitle">WHY CHOOSE US</span>
                                <h2 className="section-title">EXPERIENCE RELIABLE<br />FITNESS <span className="text-highlight">SERVICES</span></h2>
                            </div>
                            <div className="sh-right">
                                <p className="section-text">Harum congue eiusmod minus saepe, qui quis facere dolor scelerisque
                                    magnis ea nec parturient, iste odio, accumsan distinctio quibusdam nonummy placeat,
                                    habitasse sit.</p>
                                <div className="services-cta">
                                    <Link href="/services" className="btn btn-primary">MORE SERVICES <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px' }} /></Link>
                                    <button className="btn btn-outline">CONTACT US <Phone size={18} style={{ display: 'inline', marginLeft: '8px' }} /></button>
                                </div>
                            </div>
                        </div>

                        <div className="services-grid">
                            <div className="service-card card-1">
                                <div className="card-overlay"></div>
                                <div className="card-arrow"><ArrowUpRight size={24} /></div>
                                <div className="card-content">
                                    <h3 className="card-title">ONLINE PERSONAL<br />TRAINING CLASS</h3>
                                    <span className="card-number">01</span>
                                </div>
                            </div>
                            <div className="service-card card-2">
                                <div className="card-overlay"></div>
                                <div className="card-arrow"><ArrowUpRight size={24} /></div>
                                <div className="card-content">
                                    <h3 className="card-title">FUNCTIONAL<br />FITNESS TRAINING</h3>
                                    <span className="card-number">02</span>
                                </div>
                            </div>
                            <div className="service-card card-3">
                                <div className="card-overlay"></div>
                                <div className="card-arrow"><ArrowUpRight size={24} /></div>
                                <div className="card-content">
                                    <h3 className="card-title">WEIGHT LOSS<br />COACHING CLASS</h3>
                                    <span className="card-number">03</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Programs Section */}
                <section id="programs" className="programs">
                    <div className="container programs-container">
                        <div className="text-center mb-50">
                            <span className="section-subtitle">BEST WORKOUT PROGRAM</span>
                            <h2 className="section-title">MADE FOR <span className="text-highlight">YOU !</span></h2>
                        </div>

                        <div className="program-list">
                            <Link href="/programs" className="program-row">
                                <div className="pr-left">
                                    <span className="pr-num">01.</span>
                                    <div className="pr-info">
                                        <h3>BODY BUILDING DESIGN</h3>
                                        <p>9 WEEKS &middot; 12 SESSIONS</p>
                                    </div>
                                </div>
                                <div className="pr-right">
                                    <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=150&auto=format&fit=crop"
                                        className="pr-img" alt="Trainer" />
                                    <button className="pr-btn"><ArrowRight size={20} /></button>
                                </div>
                            </Link>
                            <Link href="/programs" className="program-row">
                                <div className="pr-left">
                                    <span className="pr-num">02.</span>
                                    <div className="pr-info">
                                        <h3>WEIGHT LIFTING SESSION</h3>
                                        <p>8 WEEKS &middot; 16 SESSIONS</p>
                                    </div>
                                </div>
                                <div className="pr-right">
                                    <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=150&auto=format&fit=crop"
                                        className="pr-img" alt="Trainer" />
                                    <button className="pr-btn"><ArrowRight size={20} /></button>
                                </div>
                            </Link>
                            <Link href="/programs" className="program-row">
                                <div className="pr-left">
                                    <span className="pr-num">03.</span>
                                    <div className="pr-info">
                                        <h3>FITNESS AEROBIC PROGRAM</h3>
                                        <p>6 WEEKS &middot; 12 SESSIONS</p>
                                    </div>
                                </div>
                                <div className="pr-right">
                                    <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=150&auto=format&fit=crop"
                                        className="pr-img" alt="Trainer" />
                                    <button className="pr-btn"><ArrowRight size={20} /></button>
                                </div>
                            </Link>
                            <Link href="/programs" className="program-row">
                                <div className="pr-left">
                                    <span className="pr-num">04.</span>
                                    <div className="pr-info">
                                        <h3>SLIGHT YOGA &amp; ZUMBA</h3>
                                        <p>5 WEEKS &middot; 10 SESSIONS</p>
                                    </div>
                                </div>
                                <div className="pr-right">
                                    <img src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=150&auto=format&fit=crop"
                                        className="pr-img" alt="Trainer" />
                                    <button className="pr-btn"><ArrowRight size={20} /></button>
                                </div>
                            </Link>
                        </div>
                    </div>

                    <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop"
                        className="programs-side-img" alt="Decoration" />
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="pricing">
                    <div className="container">
                        <div className="text-center mb-50">
                            <span className="section-subtitle">CHOOSE OUR PRICING</span>
                            <h2 className="section-title">SUBSCRIPTION</h2>
                        </div>

                        <div className="pricing-grid">
                            {/* Basic Plan */}
                            <div className="pricing-card">
                                <h3 className="pricing-price">Rs. 3,500 <span className="pricing-period">/ MONTH</span></h3>
                                <div className="pricing-divider"></div>
                                <ul className="pricing-features">
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> 1 Day Pass</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> Free WiFi</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> 1 Group Class</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> Fitness Orientation</li>
                                </ul>
                                <button className="btn btn-outline btn-block mt-30">CHOOSE PLAN <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px' }} /></button>
                            </div>

                            {/* Pro Plan */}
                            <div className="pricing-card popular">
                                <div className="popular-badge">MOST POPULAR</div>
                                <h3 className="pricing-price">Rs. 55,000 <span className="pricing-period">/ 6 MONTHS</span></h3>
                                <div className="pricing-divider"></div>
                                <ul className="pricing-features">
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> All Classes Included</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> Personal Trainer</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> Diet Plan Included</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> Fitness Orientation</li>
                                </ul>
                                <button className="btn btn-primary btn-block mt-30">CHOOSE PLAN <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px' }} /></button>
                            </div>

                            {/* Elite Plan */}
                            <div className="pricing-card">
                                <h3 className="pricing-price">Rs. 89,000 <span className="pricing-period">/ 1 YEAR</span></h3>
                                <div className="pricing-divider"></div>
                                <ul className="pricing-features">
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> All Classes Included</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> Access to all clubs</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> Guest Passes</li>
                                    <li><span className="check-icon"><Check size={12} strokeWidth={3} /></span> Massage Therapy Included</li>
                                </ul>
                                <button className="btn btn-outline btn-block mt-30">CHOOSE PLAN <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px' }} /></button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trainers Section */}
                <section id="trainers" className="trainers">
                    <div className="container">
                        <div className="text-center mb-50">
                            <span className="section-subtitle">OUR BEST PROFESSIONAL</span>
                            <h2 className="section-title">FITNESS <span className="text-highlight">TRAINERS</span></h2>
                        </div>

                        <div className="trainers-grid">
                            <div className="trainer-card">
                                <div className="trainer-img-wrapper">
                                    <img src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400&auto=format&fit=crop"
                                        className="trainer-img" alt="Trainer 1" />
                                </div>
                                <div className="trainer-info">
                                    <h4 className="trainer-name">KUMARI SILVA</h4>
                                    <p className="trainer-role">HEAD COACH</p>
                                    <p className="trainer-story">With over 12 years of experience, Kumari specializes in high-intensity interval training and holistic wellness to help you reach your peak potential.</p>
                                </div>
                            </div>
                            <div className="trainer-card">
                                <div className="trainer-img-wrapper">
                                    <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=400&auto=format&fit=crop"
                                        className="trainer-img" alt="Trainer 2" />
                                </div>
                                <div className="trainer-info">
                                    <h4 className="trainer-name">KASUN PERERA</h4>
                                    <p className="trainer-role">STRENGTH SPECIALIST</p>
                                    <p className="trainer-story">A former national powerlifter, Kasun focuses on building raw strength, perfect form, and developing resilient mindsets.</p>
                                </div>
                            </div>
                            <div className="trainer-card">
                                <div className="trainer-img-wrapper">
                                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
                                        className="trainer-img" alt="Trainer 3" />
                                </div>
                                <div className="trainer-info">
                                    <h4 className="trainer-name">DINESH FERNANDO</h4>
                                    <p className="trainer-role">ENDURANCE COACH</p>
                                    <p className="trainer-story">Dinesh brings his marathon running background into the gym, focusing on stamina, cardio longevity, and functional movements.</p>
                                </div>
                            </div>
                            <div className="trainer-card">
                                <div className="trainer-img-wrapper">
                                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop"
                                        className="trainer-img" alt="Trainer 4" />
                                </div>
                                <div className="trainer-info">
                                    <h4 className="trainer-name">NETHMI RATHNAYAKE</h4>
                                    <p className="trainer-role">YOGA INSTRUCTOR</p>
                                    <p className="trainer-story">Nethmi guides our mobility and recovery sessions, ensuring members maintain flexibility, reduce stress, and prevent injuries.</p>
                                </div>
                            </div>
                            <div className="trainer-card">
                                <div className="trainer-img-wrapper">
                                    <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400&auto=format&fit=crop"
                                        className="trainer-img" alt="Trainer 5" />
                                </div>
                                <div className="trainer-info">
                                    <h4 className="trainer-name">MALITH JAYASURIYA</h4>
                                    <p className="trainer-role">BODYBUILDING EXPERT</p>
                                    <p className="trainer-story">Malith creates science-backed hypertrophy programs for members looking to sculpt their bodies and pack on lean muscle.</p>
                                </div>
                            </div>
                            <div className="trainer-card">
                                <div className="trainer-img-wrapper">
                                    <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=400&auto=format&fit=crop"
                                        className="trainer-img" alt="Trainer 6" />
                                </div>
                                <div className="trainer-info">
                                    <h4 className="trainer-name">SANDUNI MENDIS</h4>
                                    <p className="trainer-role">KETTLEBELL SPECIALIST</p>
                                    <p className="trainer-story">Specializing in dynamic functional workouts, Sanduni brings intense energy to every session to burn fat and build core stability.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Consultation Section */}
                <section id="contact" className="consultation">
                    <div className="container consultation-container">
                        <div className="consultation-img-wrapper">
                            <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=500&auto=format&fit=crop"
                                className="consultation-img" alt="Consultation" />
                        </div>
                        <div className="consultation-form-wrapper">
                            <span className="section-subtitle">CONTACT US</span>
                            <h2 className="section-title">GET A FREE <span className="text-highlight">CONSULTATION</span></h2>
                            <form className="consultation-form" onSubmit={(e) => { e.preventDefault(); alert('Message Sent!'); }}>
                                <div className="form-group">
                                    <input type="text" className="form-control" placeholder="YOUR NAME" />
                                </div>
                                <div className="form-group">
                                    <input type="email" className="form-control" placeholder="YOUR EMAIL" />
                                </div>
                                <div className="form-group">
                                    <select className="form-control">
                                        <option>SELECT SERVICE</option>
                                        <option>Personal Training</option>
                                        <option>Yoga</option>
                                        <option>Bodybuilding</option>
                                    </select>
                                </div>
                                <button type="submit" className="btn btn-primary mt-15">SEND MESSAGE <ArrowRight size={18} style={{ display: 'inline', marginLeft: '8px' }} /></button>
                            </form>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </>
    );
}
