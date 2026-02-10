import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Launch = () => (
    <div className="engines-page">
        <Navbar />
        <header style={{ padding: '180px 0 120px' }}>
            <div className="container" style={{ maxWidth: 900, textAlign: 'center' }}>
                <div className="eyebrow">Launch</div>
                <h1 style={{ fontFamily: "'Source Serif 4', serif", fontWeight: 500 }}>
                    Request access to the platform.
                </h1>
                <p className="text-large" style={{ color: 'rgba(240,240,250,0.75)' }}>
                    NovaPets and the full NovaLab suite will be available here.
                    This page is under construction.
                </p>
            </div>
        </header>
        <Footer />
    </div>
);

export default Launch;
