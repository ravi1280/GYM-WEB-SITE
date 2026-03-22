"use client";

import { useEffect } from "react";

export default function Home() {
    return (
        <>
            {/* Header */}
            <header className="header">
                <div className="container header-container">
                    <a href="#" className="logo">
                        <span className="logo-icon">&#x1F4AA;</span> FITTEX
                    </a>
                    <nav className="nav">
                        <ul className="nav-list">
                            <li><a href="#home" className="active">HOME</a></li>
                            <li><a href="#about">ABOUT US</a></li>
                            <li><a href="#programs">PROGRAMS <span className="arrow">&#x25BC;</span></a></li>
                            <li><a href="#pages">PAGES <span className="arrow">&#x25BC;</span></a></li>
                            <li><a href="#blog">BLOG</a></li>
                            <li><a href="#contact">CONTACT</a></li>
                        </ul>
                    </nav>
                    <div className="header-actions">
                        <button className="search-btn">&#x1F50D;</button>
                        <button className="btn btn-primary">JOIN NOW &rarr;</button>
                    </div>
                </div>
            </header>

            <main>
                {/* Hero Section */}
                <section id="home" className="hero">
                    <div className="hero-bg"></div>
                    <div className="container hero-container">
                        <h1 className="hero-title">
                            SCULPT <span className="text-highlight">YOUR</span> BODY,<br />
                            ELEVATE <span className="text-highlight">YOUR</span> SPIRIT
                        </h1>

                        <div className="hero-content">
                            <div className="hero-stats-left">
                                <div className="floating-badge badge-1">
                                    <span className="badge-icon">&#x23F1;</span>
                                    <div className="badge-text">
                                        <span className="badge-label">Hours</span>
                                        <span className="badge-value">2.5</span>
                                    </div>
                                </div>
                                <div className="floating-badge badge-2">
                                    <span className="badge-icon">&#x1F525;</span>
                                    <div className="badge-text">
                                        <span className="badge-label">Kcal</span>
                                        <span className="badge-value">580</span>
                                    </div>
                                </div>
                                <div className="active-members">
                                    <div className="avatar-group">
                                        <img src="https://i.pravatar.cc/100?img=11" alt="Member" className="avatar" />
                                        <img src="https://i.pravatar.cc/100?img=12" alt="Member" className="avatar" />
                                        <img src="https://i.pravatar.cc/100?img=13" alt="Member" className="avatar" />
                                        <img src="https://i.pravatar.cc/100?img=14" alt="Member" className="avatar" />
                                    </div>
                                    <p><span className="text-highlight font-bold">10,000+</span> Active members</p>
                                </div>
                            </div>

                            <div className="hero-image-wrapper">
                                <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800"
                                    alt="Bodybuilder" className="hero-image" />
                            </div>

                            <div className="hero-stats-right">
                                <div className="floating-badge badge-3">
                                    <span className="badge-icon">&#x1F938;</span>
                                    <div className="badge-text">
                                        <span className="badge-label">Poses</span>
                                        <span className="badge-value">20</span>
                                    </div>
                                </div>
                                <div className="floating-badge badge-4">
                                    <span className="badge-icon">&#x1F3CB;</span>
                                    <div className="badge-text">
                                        <span className="badge-label">Sets</span>
                                        <span className="badge-value">8</span>
                                    </div>
                                </div>
                                <div className="hero-cta">
                                    <button className="btn btn-primary btn-block">TRY FOR FREE &rarr;</button>
                                    <button className="btn btn-outline btn-block">SCHEDULE TIME &#x1F4C5;</button>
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
                                <span className="stat-icon">&#x1F46A;</span>
                            </div>
                            <div className="stat-info">
                                <h3 className="stat-title">HAPPY GLOBAL<br />CUSTOMERS</h3>
                                <span className="stat-number">850<span className="text-highlight">%</span></span>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <span className="stat-icon">&#x1F3CB;</span>
                            </div>
                            <div className="stat-info">
                                <h3 className="stat-title">ADVANCED GYM<br />EQUIPMENTS</h3>
                                <span className="stat-number">920<span className="text-highlight">%</span></span>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon-wrapper">
                                <span className="stat-icon">&#x1F3C3;</span>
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
                                <span className="play-icon">&#x25B6;</span>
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
                                <li><span className="check-icon">&#x2714;</span> MODERN FACILITIES</li>
                                <li><span className="check-icon">&#x2714;</span> EXPERT TEAM</li>
                                <li><span className="check-icon">&#x2714;</span> DIVERSE OFFERING</li>
                                <li><span className="check-icon">&#x2714;</span> FITNESS FOCUS</li>
                            </ul>
                            <button className="btn btn-primary">MORE ABOUT US &rarr;</button>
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
                                    <button className="btn btn-primary">MORE SERVICES &rarr;</button>
                                    <button className="btn btn-outline">CONTACT US &#x1F4DE;</button>
                                </div>
                            </div>
                        </div>

                        <div className="services-grid">
                            <div className="service-card card-1">
                                <div className="card-overlay"></div>
                                <div className="card-arrow">&#x2197;</div>
                                <div className="card-content">
                                    <h3 className="card-title">ONLINE PERSONAL<br />TRAINING CLASS</h3>
                                    <span className="card-number">01</span>
                                </div>
                            </div>
                            <div className="service-card card-2">
                                <div className="card-overlay"></div>
                                <div className="card-arrow">&#x2197;</div>
                                <div className="card-content">
                                    <h3 className="card-title">FUNCTIONAL<br />FITNESS TRAINING</h3>
                                    <span className="card-number">02</span>
                                </div>
                            </div>
                            <div className="service-card card-3">
                                <div className="card-overlay"></div>
                                <div className="card-arrow">&#x2197;</div>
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
                            <div className="program-row">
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
                                    <button className="pr-btn">&#x2192;</button>
                                </div>
                            </div>
                            <div className="program-row">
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
                                    <button className="pr-btn">&#x2192;</button>
                                </div>
                            </div>
                            <div className="program-row">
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
                                    <button className="pr-btn">&#x2192;</button>
                                </div>
                            </div>
                            <div className="program-row">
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
                                    <button className="pr-btn">&#x2192;</button>
                                </div>
                            </div>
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
                                <h3 className="pricing-price">$11 <span className="pricing-period">/ MONTH</span></h3>
                                <div className="pricing-divider"></div>
                                <ul className="pricing-features">
                                    <li><span className="check-icon">&#x2714;</span> 1 Day Pass</li>
                                    <li><span className="check-icon">&#x2714;</span> Free WiFi</li>
                                    <li><span className="check-icon">&#x2714;</span> 1 Group Class</li>
                                    <li><span className="check-icon">&#x2714;</span> Fitness Orientation</li>
                                </ul>
                                <button className="btn btn-outline btn-block mt-30">CHOOSE PLAN &rarr;</button>
                            </div>

                            {/* Pro Plan */}
                            <div className="pricing-card popular">
                                <div className="popular-badge">MOST POPULAR</div>
                                <h3 className="pricing-price">$185 <span className="pricing-period">/ 6 MONTHS</span></h3>
                                <div className="pricing-divider"></div>
                                <ul className="pricing-features">
                                    <li><span className="check-icon">&#x2714;</span> All Classes Included</li>
                                    <li><span className="check-icon">&#x2714;</span> Personal Trainer</li>
                                    <li><span className="check-icon">&#x2714;</span> Diet Plan Included</li>
                                    <li><span className="check-icon">&#x2714;</span> Fitness Orientation</li>
                                </ul>
                                <button className="btn btn-primary btn-block mt-30">CHOOSE PLAN &rarr;</button>
                            </div>

                            {/* Elite Plan */}
                            <div className="pricing-card">
                                <h3 className="pricing-price">$299 <span className="pricing-period">/ 1 YEAR</span></h3>
                                <div className="pricing-divider"></div>
                                <ul className="pricing-features">
                                    <li><span className="check-icon">&#x2714;</span> All Classes Included</li>
                                    <li><span className="check-icon">&#x2714;</span> Access to all clubs</li>
                                    <li><span className="check-icon">&#x2714;</span> Guest Passes</li>
                                    <li><span className="check-icon">&#x2714;</span> Massage Therapy Included</li>
                                </ul>
                                <button className="btn btn-outline btn-block mt-30">CHOOSE PLAN &rarr;</button>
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
                                <img src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=200&auto=format&fit=crop"
                                    className="trainer-img" alt="Trainer 1" />
                                <h4 className="trainer-name">ELENA GOMEZ</h4>
                                <p className="trainer-role">COACH</p>
                            </div>
                            <div className="trainer-card mt-30">
                                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop"
                                    className="trainer-img" alt="Trainer 2" />
                                <h4 className="trainer-name">JOHN DOE</h4>
                                <p className="trainer-role">MEN COACH</p>
                            </div>
                            <div className="trainer-card">
                                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
                                    className="trainer-img" alt="Trainer 3" />
                                <h4 className="trainer-name">MICHAEL DAVIS</h4>
                                <p className="trainer-role">COACH</p>
                            </div>
                            <div className="trainer-card mt-30">
                                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
                                    className="trainer-img" alt="Trainer 4" />
                                <h4 className="trainer-name">SARA JANE</h4>
                                <p className="trainer-role">WOMEN COACH</p>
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
                                <button type="submit" className="btn btn-primary mt-15">SEND MESSAGE &rarr;</button>
                            </form>
                        </div>
                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="container footer-container">
                    <div className="footer-col">
                        <a href="#" className="logo">
                            <span className="logo-icon">&#x1F4AA;</span> FITTEX
                        </a>
                        <p className="footer-text mt-15">Aptent elementum nullam quas duis, natus tempus, sunt habitasse sunt
                            beatae! Aptent enim dolorem aliquet.</p>
                    </div>
                    <div className="footer-col">
                        <h4 className="footer-title">LET&apos;S GET STARTED!</h4>
                        <p className="footer-text">Don&apos;t wait, start now!</p>
                        <div style={{ marginTop: '20px' }}>
                            <button className="btn btn-primary">JOIN NOW &rarr;</button>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="container">
                        <p>&copy; 2026 FITTEX. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    );
}
