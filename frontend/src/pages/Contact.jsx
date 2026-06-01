import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Contact.css';

const Contact = () => {
    const [form, setForm] = useState({
        name: '',
        workEmail: '',
        organization: '',
        topic: 'general',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const onChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="contact-page">
            <Navbar />
            <header className="contact-hero">
                <div className="container contact-hero-content">
                    <div className="eyebrow">Contact</div>
                    <h1>Start a focused conversation.</h1>
                    <p className="text-large">
                        Share your domain, constraints, and operating context. We respond to inquiries
                        related to structured intelligence systems, platform integration, and custom deployments.
                    </p>
                </div>
            </header>

            <section className="section contact-section">
                <div className="container contact-layout">
                    <div className="contact-panel">
                        <h2>Contact Us</h2>
                        <p>
                            This form is for research, platform, and services discussions.
                            For early access updates, use the Early Access flow.
                        </p>
                        <ul>
                            <li>Architecture and deployment inquiries</li>
                            <li>Enterprise integration discussions</li>
                            <li>Research and collaboration requests</li>
                        </ul>
                    </div>

                    <form className="contact-form" onSubmit={onSubmit}>
                        <label>
                            Name
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={onChange}
                                placeholder="Your name"
                                autoComplete="name"
                                required
                            />
                        </label>

                        <label>
                            Work Email
                            <input
                                type="email"
                                name="workEmail"
                                value={form.workEmail}
                                onChange={onChange}
                                placeholder="you@organization.com"
                                autoComplete="email"
                                required
                            />
                        </label>

                        <label>
                            Organization
                            <input
                                type="text"
                                name="organization"
                                value={form.organization}
                                onChange={onChange}
                                placeholder="Organization"
                                autoComplete="organization"
                            />
                        </label>

                        <label>
                            Topic
                            <select name="topic" value={form.topic} onChange={onChange}>
                                <option value="general">General Inquiry</option>
                                <option value="platforms">Platforms</option>
                                <option value="services">Services</option>
                                <option value="research">Research Collaboration</option>
                            </select>
                        </label>

                        <label>
                            Message
                            <textarea
                                name="message"
                                value={form.message}
                                onChange={onChange}
                                placeholder="Describe your objectives, constraints, and expected system scope."
                                rows={6}
                                required
                            />
                        </label>

                        <button type="submit" className="btn btn-primary">Send Inquiry</button>

                        {submitted && (
                            <p className="contact-status">
                                Inquiry captured. We will get back to you by email.
                            </p>
                        )}
                    </form>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default Contact;
