import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => (
    <div className="engines-page">
        <Navbar />
        <header style={{ padding: '180px 0 120px' }}>
            <div className="container" style={{ maxWidth: 900 }}>
                <div className="eyebrow">About</div>
                <h1 style={{ fontFamily: "'Source Serif 4', serif", fontWeight: 500 }}>
                    What Novacept AI is.
                </h1>
                <p className="text-large" style={{ color: 'rgba(240,240,250,0.75)' }}>
                    Our vision, principles, and the story behind building intelligence
                    systems with integrity. This page is under construction.
                </p>
            </div>
        </header>
        <Footer />
    </div>
);

export default About;
