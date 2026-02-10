import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Platforms = () => (
    <div className="engines-page">
        <Navbar />
        <header style={{ padding: '180px 0 120px' }}>
            <div className="container" style={{ maxWidth: 900 }}>
                <div className="eyebrow">Platforms</div>
                <h1 style={{ fontFamily: "'Source Serif 4', serif", fontWeight: 500 }}>
                    Products built on NovaLab engines.
                </h1>
                <p className="text-large" style={{ color: 'rgba(240,240,250,0.75)' }}>
                    Each platform is a user-facing product powered by one or more domain engines.
                    This page is under construction.
                </p>
            </div>
        </header>
        <Footer />
    </div>
);

export default Platforms;
