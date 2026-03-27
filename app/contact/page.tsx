"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
    return (
        <>
            <Header />
            <main>
                <section className="about-hero">
                    <div className="container text-center">
                        <h1 className="hero-title-modern">
                            GET IN <span className="text-highlight">TOUCH</span>
                        </h1>
                    </div>
                </section>

                <section className="contact-details" style={{ padding: '100px 0' }}>
                    <div className="container">
                        <div className="contact-grid">
                            <div className="contact-info-card">
                                <div className="contact-info-icon"><MapPin size={40} /></div>
                                <h3>VISIT US</h3>
                                <p>No. 123 Fitness Plaza, Galle Road,<br />Colombo 03, Sri Lanka</p>
                            </div>
                            <div className="contact-info-card">
                                <div className="contact-info-icon"><Phone size={40} /></div>
                                <h3>CALL US</h3>
                                <p>+94 11 234 5678<br />+94 77 123 4567</p>
                            </div>
                            <div className="contact-info-card">
                                <div className="contact-info-icon"><Mail size={40} /></div>
                                <h3>EMAIL US</h3>
                                <p>info@fittex.lk<br />support@fittex.lk</p>
                            </div>
                            <div className="contact-info-card">
                                <div className="contact-info-icon"><Clock size={40} /></div>
                                <h3>WORKING HOURS</h3>
                                <p>MON - FRI: 5:00 AM - 10:00 PM<br />SAT - SUN: 6:00 AM - 8:00 PM</p>
                            </div>
                        </div>

                        <div className="consultation-form-wrapper" style={{ maxWidth: '800px', margin: '80px auto' }}>
                            <div className="text-center mb-50">
                                <span className="section-subtitle">SEND A MESSAGE</span>
                                <h2 className="section-title">FREE <span className="text-highlight">CONSULTATION</span></h2>
                            </div>
                            <form className="consultation-form" onSubmit={(e) => { e.preventDefault(); alert('Message Sent!'); }}>
                                <div className="form-group">
                                    <input type="text" className="form-control" placeholder="YOUR NAME" required />
                                </div>
                                <div className="form-group">
                                    <input type="email" className="form-control" placeholder="YOUR EMAIL" required />
                                </div>
                                <div className="form-group">
                                    <select className="form-control" required defaultValue="">
                                        <option value="" disabled>SELECT SERVICE</option>
                                        <option value="pt">Personal Training</option>
                                        <option value="yoga">Yoga & Mobility</option>
                                        <option value="bodybuilding">Bodybuilding</option>
                                        <option value="weightloss">Weight Loss Coaching</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <textarea className="form-control" placeholder="YOUR MESSAGE" rows={5} style={{ resize: 'none' }}></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary mt-15" style={{ width: '100%' }}>
                                    SEND MESSAGE <Send size={18} style={{ display: 'inline', marginLeft: '8px' }} />
                                </button>
                            </form>
                        </div>

                        <div className="map-section mt-50">
                            <div className="map-placeholder">
                                <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" alt="Map Mockup" />
                                <div style={{ position: 'absolute', zIndex: 2, textAlign: 'center' }}>
                                    <MapPin size={48} color="#d4f20f" style={{ marginBottom: '10px' }} />
                                    <h3>FITTEX COLOMBO</h3>
                                    <p>Our Premier Facility</p>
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
