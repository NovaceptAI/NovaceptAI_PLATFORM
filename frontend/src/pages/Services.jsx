import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Services = () => (
    <div className="engines-page">
        <Navbar />
        <header style={{ padding: '180px 0 120px' }}>
            <div className="container" style={{ maxWidth: 900 }}>
                <div className="eyebrow">Services</div>
                <h1 style={{ fontFamily: "'Source Serif 4', serif", fontWeight: 500 }}>
                    Custom intelligence systems, end to end.
                </h1>
                <p className="text-large" style={{ color: 'rgba(240,240,250,0.75)' }}>
                    Full-stack AI development, domain-specific deployments, and enterprise
                    systems driven by NovaLab engines. This page is under construction.
                </p>
            </div>
        </header>
        <Footer />
    </div>
);

export default Services;
