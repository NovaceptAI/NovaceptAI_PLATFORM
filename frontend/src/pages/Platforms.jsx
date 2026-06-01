import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Platforms.css';

const Platforms = () => {
    const navigate = useNavigate();
    const [view, setView] = useState('gateway');
    const [transition, setTransition] = useState('');

    const selectPath = (target) => {
        if (transition) return;
        setTransition(target);

        if (target === 'domain') {
            window.setTimeout(() => {
                setView('domain');
                setTransition('');
                window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
            }, 820);
            return;
        }

        window.setTimeout(() => {
            navigate('/novalab');
        }, 820);
    };

    return (
        <div className={`platforms-page ${transition ? `is-transitioning transition-${transition}` : ''}`}>
            <Navbar />

            {view === 'gateway' && (
                <header className="platform-gateway">
                    <div className="container">
                        <div className="eyebrow gateway-eyebrow">Platform Paths</div>
                        <div className="gateway-frame">
                            <button type="button" className="gateway-panel gateway-domain" onClick={() => selectPath('domain')}>
                                <span className="gateway-label">Domain Platforms</span>
                                <h1>Domain platforms intelligence.</h1>
                                <p>
                                    Domain-specific products built with modular engines, explicit constraints,
                                    and continuity across real workflows.
                                </p>
                                <span className="gateway-action">Enter Domain Platforms</span>
                            </button>

                            <button type="button" className="gateway-panel gateway-infra" onClick={() => selectPath('infrastructure')}>
                                <span className="gateway-label">NovaLab Layer</span>
                                <h2>Infrastructure Intelligence Platform</h2>
                                <p>
                                    The shared system layer under development that governs orchestration,
                                    evaluation, and cross-domain intelligence continuity.
                                </p>
                                <span className="gateway-action">Enter NovaLab</span>
                            </button>
                        </div>
                    </div>
                </header>
            )}

            {view === 'domain' && (
                <>
                    <header className="platforms-hero">
                        <div className="container platforms-hero-content">
                            <div className="eyebrow">Platforms</div>
                            <h1>Domain platforms powered by structured intelligence.</h1>
                            <p className="text-large">
                                Each Novacept platform applies NovaLab architecture to a specific domain, combining
                                modular reasoning engines, domain constraints, and system continuity into deployable environments.
                            </p>
                            <div className="platforms-hero-ctas">
                                <Link to="/novalab" className="btn btn-primary">Explore NovaLab</Link>
                                <Link to="/early-access" className="btn btn-secondary">Request Early Access</Link>
                            </div>
                        </div>
                    </header>

                    <section className="section platforms-section">
                        <div className="container">
                            <div className="section-title">
                                <div className="eyebrow">Platform Portfolio</div>
                                <h2>Domain-specific platforms with explicit engine composition</h2>
                            </div>

                            <div className="platform-cards">
                                <article className="platform-card">
                                    <div className="platform-head">
                                        <h3>NovaStudy</h3>
                                        <span className="platform-status deployable">Deployable (Beta)</span>
                                    </div>
                                    <p className="platform-subtitle">Research &amp; Learning Intelligence Platform</p>
                                    <p>
                                        NovaStudy structures inquiry, evidence, and synthesis across complex knowledge domains.
                                        It applies disciplined reasoning and traceable knowledge flows to research and learning workflows.
                                    </p>
                                    <p className="platform-powered">Powered by: ATOM • LOGOS • NEXUS</p>
                                    <div className="platform-focus">
                                        <div className="platform-focus-label">Focus</div>
                                        <ul>
                                            <li>Structured research workflows</li>
                                            <li>Evidence tracking and synthesis</li>
                                            <li>Knowledge continuity across sessions</li>
                                        </ul>
                                    </div>
                                    <Link to="/self-learning" className="platform-link">Explore NovaStudy</Link>
                                </article>

                                <article className="platform-card">
                                    <div className="platform-head">
                                        <h3>NovaPets</h3>
                                        <span className="platform-status early">Early Deployment</span>
                                    </div>
                                    <p className="platform-subtitle">Animal &amp; Nutrition Intelligence Platform</p>
                                    <p>
                                        NovaPets applies structured reasoning to animal health, nutrition, and longitudinal care.
                                        It integrates biological constraints with contextual evaluation to support informed decision-making.
                                    </p>
                                    <p className="platform-powered">Powered by: NUTRA • VITA • MOTUS • NEXUS</p>
                                    <div className="platform-focus">
                                        <div className="platform-focus-label">Focus</div>
                                        <ul>
                                            <li>Nutrition modeling</li>
                                            <li>Health context interpretation</li>
                                            <li>Care continuity and structured tracking</li>
                                        </ul>
                                    </div>
                                    <a href="https://novapets.in" className="platform-link" target="_blank" rel="noopener noreferrer">Explore NovaPets</a>
                                </article>

                                <article className="platform-card">
                                    <div className="platform-head">
                                        <h3>NovaMediFusion</h3>
                                        <span className="platform-status development">In Development</span>
                                    </div>
                                    <p className="platform-subtitle">Medical Data &amp; Health Structuring Platform</p>
                                    <p>
                                        NovaMediFusion focuses on organizing and interpreting complex medical data
                                        using disciplined biological reasoning and evidence-aware logic.
                                    </p>
                                    <p className="platform-powered">Powered by: VITA • ATOM • LOGOS • NEXUS</p>
                                    <div className="platform-focus">
                                        <div className="platform-focus-label">Focus</div>
                                        <ul>
                                            <li>Clinical data structuring</li>
                                            <li>Evidence-aligned interpretation</li>
                                            <li>Biomedical research synthesis</li>
                                        </ul>
                                    </div>
                                    <Link to="/health-tech" className="platform-link">Learn More</Link>
                                </article>
                            </div>
                        </div>
                    </section>

                    <section className="section platforms-section">
                        <div className="container">
                            <div className="section-title">
                                <div className="eyebrow">How Platforms Relate to NovaLab</div>
                                <h2>Domain expression on shared system architecture</h2>
                            </div>
                            <div className="platforms-callout">
                                <p>
                                    Each platform represents a domain-specific expression of NovaLab architecture.
                                </p>
                                <ul>
                                    <li>Shared system layers</li>
                                    <li>Engine orchestration</li>
                                    <li>Context continuity</li>
                                    <li>Evaluation logic</li>
                                </ul>
                                <p>
                                    As NovaLab infrastructure matures, these platforms will progressively integrate into
                                    a unified intelligence environment.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="section platforms-section">
                        <div className="container">
                            <div className="section-title">
                                <div className="eyebrow">Built on Engines, Not Prompts</div>
                                <h2>Structured systems with explicit reasoning boundaries</h2>
                            </div>
                            <p className="platforms-paragraph">
                                Platforms are not isolated tools. They are structured systems powered by modular engines,
                                designed to operate under domain-specific constraints with explicit reasoning boundaries.
                            </p>
                            <div className="platforms-guarantees">
                                <span>Coherent system behavior</span>
                                <span>Controlled inference</span>
                                <span>Cross-domain extensibility</span>
                            </div>
                        </div>
                    </section>

                    <section className="section platforms-closing">
                        <div className="container platforms-closing-content">
                            <h2>From domain platforms to unified infrastructure.</h2>
                            <p>
                                Novacept AI builds intelligence systems in layers, deployable platforms today,
                                converging infrastructure tomorrow.
                            </p>
                            <div className="platforms-hero-ctas">
                                <Link to="/novalab" className="btn btn-primary">Explore NovaLab</Link>
                                <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
                            </div>
                        </div>
                    </section>
                </>
            )}

            <Footer />
        </div>
    );
};

export default Platforms;
