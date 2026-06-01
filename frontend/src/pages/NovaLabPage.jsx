import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './NovaLabPage.css';

const architectureLayers = [
    {
        title: 'System Layer',
        text: 'Shared runtime, orchestration controls, and governance boundaries that keep behavior consistent across domains.'
    },
    {
        title: 'Engine Layer',
        text: 'Modular reasoning engines that apply domain constraints, structured logic, and explicit evaluation paths.'
    },
    {
        title: 'Platform Layer',
        text: 'Domain-facing product environments where users operate, review outputs, and maintain workflow continuity.'
    },
    {
        title: 'Services Layer',
        text: 'Custom deployment and integration workflows for organizations requiring architecture-level adaptation.'
    }
];

const buildStages = [
    {
        stage: 'Stage 01',
        title: 'Architecture Foundation',
        status: 'Completed',
        text: 'Core framework definition for context, knowledge, reasoning, orchestration, and learning boundaries.'
    },
    {
        stage: 'Stage 02',
        title: 'Engine Prototyping',
        status: 'Active',
        text: 'Modular engine development with domain-specific constraints and structured reasoning pathways.'
    },
    {
        stage: 'Stage 03',
        title: 'Platform Integration',
        status: 'Active',
        text: 'Embedding engines into domain platforms while preserving continuity, governance, and evaluability.'
    },
    {
        stage: 'Stage 04',
        title: 'Unified Infrastructure Convergence',
        status: 'Planned',
        text: 'Progressive alignment of platform feedback into one coherent NovaLab intelligence infrastructure.'
    }
];

const modelClasses = [
    {
        title: 'Foundation Language Models',
        text: 'Used for broad semantic reasoning and language generation under architecture constraints.'
    },
    {
        title: 'Embedding and Retrieval Models',
        text: 'Used for knowledge grounding, context linking, and relevance mapping across structured sources.'
    },
    {
        title: 'Ranking and Selection Models',
        text: 'Used to prioritize evidence, candidate outputs, and decision pathways based on explicit criteria.'
    },
    {
        title: 'Evaluation and Safety Layers',
        text: 'Used to enforce domain boundaries, quality checks, and controlled behavior before output delivery.'
    }
];

const NovaLabPage = () => (
    <div className="novalab-page">
        <Navbar />

        <header className="novalab-page-hero">
            <div className="container novalab-page-hero-content">
                <div className="eyebrow">NovaLab</div>
                <h1>NovaLab — Infrastructure Intelligence Platform (IIP).</h1>
                <p className="text-large">
                    NovaLab is the platform layer behind Novacept AI systems. It combines modular engines,
                    shared architecture logic, and staged infrastructure development to support structured
                    intelligence across domains.
                </p>
                <div className="novalab-page-ctas">
                    <Link to="/engines" className="btn btn-primary">View Engines</Link>
                    <Link to="/platforms" className="btn btn-secondary">View Platforms</Link>
                </div>
            </div>
        </header>

        <section className="section novalab-page-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">Architecture</div>
                    <h2>System composition at a high level</h2>
                </div>
                <div className="novalab-page-grid">
                    {architectureLayers.map((item) => (
                        <article key={item.title} className="novalab-card">
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>

        <section className="section novalab-page-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">Build Stages</div>
                    <h2>Development progression</h2>
                </div>
                <div className="novalab-stages">
                    {buildStages.map((item) => (
                        <article key={item.stage} className="novalab-stage">
                            <div className="novalab-stage-top">
                                <span className="novalab-stage-code">{item.stage}</span>
                                <span className={`novalab-stage-status ${item.status.toLowerCase()}`}>{item.status}</span>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>

        <section className="section novalab-page-section">
            <div className="container">
                <div className="section-title">
                    <div className="eyebrow">Model Strategy</div>
                    <h2>High-level model classes involved</h2>
                </div>
                <p className="novalab-page-note">
                    NovaLab is model-agnostic. It is designed to orchestrate model classes as components
                    within a governed architecture, not as isolated endpoints.
                </p>
                <div className="novalab-page-grid">
                    {modelClasses.map((item) => (
                        <article key={item.title} className="novalab-card">
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>

        <section className="section novalab-page-closing">
            <div className="container novalab-page-closing-content">
                <h2>NovaLab is infrastructure-first by design.</h2>
                <p>
                    Engines, platforms, and services are built as coordinated layers over the same
                    architectural foundation.
                </p>
                <div className="novalab-page-ctas">
                    <Link to="/platforms" className="btn btn-primary">Explore Platforms</Link>
                    <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
                </div>
            </div>
        </section>

        <Footer />
    </div>
);

export default NovaLabPage;
