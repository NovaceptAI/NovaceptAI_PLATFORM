import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Research.css';

const Research = () => (
    <div className="research-page">
        <Navbar />
        <header className="research-hero">
            <div className="container research-hero-content">
                <div className="eyebrow">Research</div>
                <h1>Research driving structured intelligence.</h1>
                <p className="text-large">
                    Novacept AI research focuses on how reasoning systems are designed, evaluated, and deployed
                    across domains. Our work informs the architecture of NovaLab and the development of domain platforms.
                </p>
                <div className="research-hero-ctas">
                    <Link to="/novalab" className="btn btn-primary">Explore NovaLab</Link>
                    <Link to="/platforms" className="btn btn-secondary">View Platforms</Link>
                </div>
            </div>
        </header>

        <section className="section research-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">Research Philosophy</div>
                    <h2>Architecture before output</h2>
                </div>
                <div className="research-callout">
                    <p>We do not treat intelligence as output generation.</p>
                    <ul>
                        <li>How knowledge is structured</li>
                        <li>How uncertainty is represented</li>
                        <li>How domain constraints shape reasoning</li>
                        <li>How evaluation logic must be explicit</li>
                    </ul>
                    <p>NovaLab exists as a direct result of this research.</p>
                </div>
            </div>
        </section>

        <section className="section research-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">Core Research Areas</div>
                    <h2>Three active research tracks</h2>
                </div>
                <div className="research-area-grid">
                    <article className="research-card">
                        <h3>1. Structured Reasoning Systems</h3>
                        <p>
                            Investigating how modular engines can enforce domain-specific logic while remaining interoperable.
                        </p>
                        <div className="research-focus-label">Focus areas</div>
                        <ul>
                            <li>Hypothesis management</li>
                            <li>Evidence traceability</li>
                            <li>Contradiction detection</li>
                            <li>Cross-engine coordination</li>
                        </ul>
                        <p className="research-informs">This research informs ATOM, LOGOS, and NEXUS.</p>
                    </article>
                    <article className="research-card">
                        <h3>2. Domain-Constrained Intelligence</h3>
                        <p>
                            Exploring how reasoning systems adapt to biological, financial, and regulatory constraints without overreach.
                        </p>
                        <div className="research-focus-label">Focus areas</div>
                        <ul>
                            <li>Controlled inference in health systems</li>
                            <li>Risk-aware decision modeling</li>
                            <li>Nutritional and metabolic co-reasoning</li>
                        </ul>
                        <p className="research-informs">This research informs VITA, AURUM, and NUTRA.</p>
                    </article>
                    <article className="research-card">
                        <h3>3. System Orchestration &amp; Continuity</h3>
                        <p>
                            Studying how context persists across sessions and how multi-engine coordination can be formally evaluated.
                        </p>
                        <div className="research-focus-label">Focus areas</div>
                        <ul>
                            <li>Task routing logic</li>
                            <li>Context governance</li>
                            <li>Evaluation loops</li>
                            <li>Failure-mode analysis</li>
                        </ul>
                        <p className="research-informs">This research informs NEXUS and the NovaLab orchestration layer.</p>
                    </article>
                </div>
            </div>
        </section>

        <section className="section research-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">Applied Research Across Platforms</div>
                    <h2>Platforms as living research environments</h2>
                </div>
                <div className="research-platforms">
                    <div><strong>NovaStudy</strong><span>Explores research structuring and knowledge synthesis systems.</span></div>
                    <div><strong>NovaPets</strong><span>Investigates biological reasoning under real-world variability.</span></div>
                    <div><strong>NovaMediFusion</strong><span>Studies medical data structuring and evidence-aligned interpretation.</span></div>
                </div>
                <p className="research-note">
                    Each platform contributes feedback and validation signals to NovaLab architecture.
                </p>
            </div>
        </section>

        <section className="section research-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">Why This Matters</div>
                    <h2>Reliability through structured evolution</h2>
                </div>
                <p className="research-paragraph">Most AI systems optimize for responsiveness.</p>
                <div className="research-focus-row">
                    <span>Integrity of reasoning</span>
                    <span>Traceability of outputs</span>
                    <span>Explicit domain boundaries</span>
                    <span>System evolution over time</span>
                </div>
                <p className="research-paragraph">The result is infrastructure designed for reliability, not novelty.</p>
            </div>
        </section>

        <section className="section research-closing">
            <div className="container research-closing-content">
                <div className="section-title">
                    <div className="eyebrow">Publication &amp; Collaboration</div>
                    <h2>Formal documentation in progress</h2>
                </div>
                <p>
                    We are developing formal research documentation across modular engine design,
                    domain-specific evaluation frameworks, and multi-layer orchestration systems.
                    Collaboration inquiries are welcome.
                </p>
                <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            </div>
        </section>
        <Footer />
    </div>
);

export default Research;
