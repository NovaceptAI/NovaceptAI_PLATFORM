import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Services.css';

const Services = () => (
    <div className="services-page">
        <Navbar />
        <header className="services-hero">
            <div className="container services-hero-content">
                <div className="eyebrow">Services</div>
                <h1>Custom intelligence systems, end to end.</h1>
                <p className="text-large">
                    We design and deploy full-stack intelligence systems for organizations that require
                    structure, traceability, and domain control. Services combine NovaLab&rsquo;s platform layer
                    with modular engines to deliver domain-specific reasoning, operational continuity, and
                    governed decision workflows.
                </p>
                <div className="services-hero-ctas">
                    <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                </div>
            </div>
        </header>

        <section className="section services-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">What We Build</div>
                    <h2>Service categories grounded in architecture</h2>
                </div>
                <article className="services-rapid-slab">
                    <div className="service-card-badge">Rapid Delivery</div>
                    <h3>Web &amp; Mobile Builds (AI / Non-AI)</h3>
                    <p>
                        We deliver production-ready websites and mobile applications within 2-7 days.
                        For plug-and-play AI websites, first delivery can begin in 48 hours.
                    </p>
                    <div className="services-rapid-metrics">
                        <span>48-hour minimum start</span>
                        <span>2-7 day full delivery</span>
                        <span>Deployment-ready handoff</span>
                    </div>
                </article>

                <div className="services-track-label">Intelligent Systems Delivery</div>
                <div className="services-grid">
                    <article className="service-card">
                        <div className="service-card-badge service-card-badge-system">Intelligent Systems Delivery</div>
                        <h3>Custom Intelligence Systems</h3>
                        <p>We design complete intelligence architectures from first principles, aligned to domain constraints and operational requirements.</p>
                        <ul>
                            <li>End-to-end system architecture</li>
                            <li>Domain-specific reasoning systems</li>
                            <li>Structured knowledge pipelines</li>
                            <li>Evaluation and governance layers</li>
                        </ul>
                    </article>
                    <article className="service-card">
                        <div className="service-card-badge service-card-badge-system">Intelligent Systems Delivery</div>
                        <h3>Engine Integration</h3>
                        <p>We integrate NovaLab engines into existing infrastructure without breaking workflow continuity.</p>
                        <ul>
                            <li>Engine embedding into internal platforms and tools</li>
                            <li>Multi-engine orchestration across workflows</li>
                            <li>Context continuity design across systems</li>
                        </ul>
                    </article>
                    <article className="service-card">
                        <div className="service-card-badge service-card-badge-system">Intelligent Systems Delivery</div>
                        <h3>Enterprise Deployments</h3>
                        <p>We deploy production systems for environments where reasoning quality, control, and auditability are required.</p>
                        <ul>
                            <li>Research copilots</li>
                            <li>Decision intelligence systems</li>
                            <li>Compliance and governance systems</li>
                            <li>Risk modeling frameworks</li>
                        </ul>
                    </article>
                </div>
            </div>
        </section>

        <section className="section services-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">Why Architecture Matters</div>
                    <h2>Designed for reasoning integrity at scale</h2>
                </div>
                <div className="services-narrative">
                    <p>Most implementations optimize prompts. We optimize architecture. That difference determines whether a system remains reliable under real operational load.</p>
                    <p>NovaLab services are engine-driven, with reasoning logic aligned to domain rules rather than ad hoc interactions.</p>
                    <p>Continuity is designed into workflow: context, state, and constraints persist across tasks instead of resetting each step.</p>
                    <p>Evaluation logic is explicit. Outputs are assessed against defined criteria, making behavior measurable and reviewable.</p>
                </div>
            </div>
        </section>

        <section className="section services-section">
            <div className="container services-two-col">
                <div>
                    <div className="section-title">
                        <div className="eyebrow">Who We Work With</div>
                        <h2>Teams operating in complex domains</h2>
                    </div>
                    <ul className="services-list">
                        <li>Research organizations</li>
                        <li>Financial institutions</li>
                        <li>Health and biotech teams</li>
                        <li>Policy and regulatory bodies</li>
                        <li>Complex product teams</li>
                    </ul>
                </div>
                <div>
                    <div className="section-title">
                        <div className="eyebrow">Engagement Model</div>
                        <h2>Methodical delivery sequence</h2>
                    </div>
                    <ol className="services-steps">
                        <li>
                            <strong>Problem Structuring</strong>
                            <p>Define objectives, constraints, risk boundaries, and decision requirements.</p>
                        </li>
                        <li>
                            <strong>Architecture Design</strong>
                            <p>Design the NovaLab system blueprint across context, knowledge, reasoning, orchestration, and evaluation.</p>
                        </li>
                        <li>
                            <strong>Engine Selection</strong>
                            <p>Select and configure the engine mix for domain fit and operational scope.</p>
                        </li>
                        <li>
                            <strong>Controlled Deployment</strong>
                            <p>Deploy in staged environments with observability and governance checkpoints.</p>
                        </li>
                        <li>
                            <strong>Evaluation &amp; Iteration</strong>
                            <p>Measure against explicit criteria and refine through disciplined iteration.</p>
                        </li>
                    </ol>
                </div>
            </div>
        </section>

        <section className="section services-closing">
            <div className="container services-closing-content">
                <h2>Build With NovaLab</h2>
                <p>
                    If your organization needs intelligence systems that are structured, governed, and built for
                    operational use, we should talk.
                </p>
                <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            </div>
        </section>
        <Footer />
    </div>
);

export default Services;
