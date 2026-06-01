import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Launch.css';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const Launch = () => {
    const [form, setForm] = useState({ name: '', email: '' });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const onChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        if (!form.email.trim()) {
            setStatus({ type: 'error', message: 'Please enter your email.' });
            return;
        }

        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await fetch(`${API_BASE_URL}/api/early-access/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: form.name, email: form.email }),
            });

            const payload = await response.json();
            if (!response.ok || payload.status !== 'ok') {
                throw new Error(payload.message || 'Could not register right now.');
            }

            setStatus({
                type: 'success',
                message: payload.message || 'You are registered. We will notify you first when access opens.',
            });
            setForm({ name: '', email: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.message || 'Could not register right now. Please try again.',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="engines-page">
            <Navbar />
            <header className="early-access-hero">
                <div className="container early-access-content">
                    <div className="eyebrow">Early Access</div>
                    <h1>Get first access to Novacept AI</h1>
                    <p className="text-large early-access-subline">
                        Register your email to receive priority access when NovaLab and the platform experience open publicly.
                    </p>

                    <form className="early-access-form" onSubmit={onSubmit}>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={onChange}
                            placeholder="Your name (optional)"
                            autoComplete="name"
                        />
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={onChange}
                            placeholder="Your email"
                            autoComplete="email"
                            required
                        />
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Registering...' : 'Join Early Access'}
                        </button>
                    </form>

                    {status.message && (
                        <p className={`early-access-status ${status.type}`}>{status.message}</p>
                    )}
                </div>
            </header>
            <Footer />
        </div>
    );
};

export default Launch;
