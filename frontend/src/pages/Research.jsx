import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Research = () => (
    <div className="engines-page">
        <Navbar />
        <header style={{ padding: '180px 0 120px' }}>
            <div className="container" style={{ maxWidth: 900 }}>
                <div className="eyebrow">Research</div>
                <h1 style={{ fontFamily: "'Source Serif 4', serif", fontWeight: 500 }}>
                    Architecture thinking and system philosophy.
                </h1>
                <p className="text-large" style={{ color: 'rgba(240,240,250,0.75)' }}>
                    Case studies, whitepapers, and deep dives into the reasoning behind
                    NovaLab. This page is under construction.
                </p>
            </div>
        </header>
        <Footer />
    </div>
);

export default Research;
