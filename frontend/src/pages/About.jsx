import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './About.css';

const About = () => (
    <div className="about-page">
        <Navbar />
        <header className="about-hero">
            <div className="container about-hero-content">
                <div className="eyebrow">About</div>
                <h1>Novacept AI builds structured intelligence systems powered by modular reasoning engines.</h1>
                <p className="text-large">
                    Novacept AI was created to address a structural limitation in modern AI systems:
                    output without architecture. Rather than building single-use tools, Novacept was
                    designed around modular reasoning engines and shared system layers, prioritizing
                    structure, evaluation, and continuity over isolated responses.
                </p>
                <div className="about-hero-ctas">
                    <Link to="/early-access" className="btn btn-primary">Request Early Access</Link>
                    <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
                </div>
            </div>
        </header>

        <section className="section about-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">System Structure</div>
                    <h2>Canonical platform relationship</h2>
                </div>
                <div className="about-callout">
                    NovaLab is the platform layer. Engines are modular reasoning systems developed within NovaLab.
                    Tools are product experiences powered by one or more engines. Services apply NovaLab architecture
                    to custom deployments.
                </div>
            </div>
        </section>

        <section className="section about-section">
            <div className="container about-two-col">
                <div>
                    <div className="section-title">
                        <div className="eyebrow">Current State</div>
                        <h2>Development stage clarity</h2>
                    </div>
                    <ul className="about-status-list">
                        <li><span>NovaLab</span><strong>In Development</strong></li>
                        <li><span>Engines</span><strong>Prototyping</strong></li>
                        <li><span>Public Platform</span><strong>Pre-launch</strong></li>
                        <li><span>Services</span><strong>Available for custom engagement</strong></li>
                    </ul>
                </div>
                <div>
                    <div className="section-title">
                        <div className="eyebrow">Architecture Position</div>
                        <h2>How Novacept is built</h2>
                    </div>
                    <div className="about-narrative">
                        <p>Novacept is architecture-first, not prompt-first. System behavior is shaped through explicit layers, engine boundaries, and evaluation logic.</p>
                        <p>Reasoning is domain-aware. Constraints are enforced by design to preserve continuity across workflows and teams.</p>
                        <p>The objective is operational reliability through structured intelligence, not isolated generation.</p>
                    </div>
                </div>
            </div>
        </section>

        <section className="section about-section">
            <div className="container about-two-col">
                <div>
                    <div className="section-title">
                        <div className="eyebrow">Trust & Governance</div>
                        <h2>Boundary-first operating principles</h2>
                    </div>
                    <ul className="about-principles">
                        <li>Secure cloud infrastructure</li>
                        <li>Architecture-driven evaluation logic</li>
                        <li>Domain-aware constraints</li>
                        <li>Minimal data retention by default</li>
                        <li>Context persistence only when necessary</li>
                        <li>No model training on client data without explicit agreement</li>
                    </ul>
                </div>
                <div>
                    <div className="section-title">
                        <div className="eyebrow">Who We Work With</div>
                        <h2>High-trust, complex domains</h2>
                    </div>
                    <ul className="about-principles">
                        <li>Research organizations</li>
                        <li>Financial institutions</li>
                        <li>Health and biotech teams</li>
                        <li>Policy and regulatory bodies</li>
                        <li>Complex product teams</li>
                    </ul>
                    <p className="about-meta-note">Leadership details will be shared publicly at launch.</p>
                </div>
            </div>
        </section>

        <section className="section about-closing">
            <div className="container about-closing-content">
                <h2>Built for structured intelligence, not surface-level automation.</h2>
                <p>
                    For organizations evaluating long-term AI architecture, we welcome focused conversations.
                </p>
                <div className="about-hero-ctas">
                    <Link to="/early-access" className="btn btn-primary">Request Early Access</Link>
                    <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
                </div>
            </div>
        </section>
        <Footer />
    </div>
);

export default About;
