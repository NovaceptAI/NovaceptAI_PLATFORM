import React, { useMemo, useState } from 'react';
import './CoreBriefingPanel.css';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const starterPrompts = [
    'Explain NovaLab like a system architecture',
    'Compare NEXUS and LOGOS in practical terms',
    'How do the five shared layers coordinate across engines?',
    'What is Novacept\'s current platform tech stack?',
];

const initialBriefing = {
    title: 'Core Briefing',
    answer: 'Select a prompt or ask a Novacept-specific question to generate a focused architecture brief.',
    why: [],
    stack_map: [],
    related_engines: [],
    followups: starterPrompts,
    citations: [],
};

const CoreBriefingPanel = ({ open, onClose }) => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [briefing, setBriefing] = useState(initialBriefing);
    const [recentQueries, setRecentQueries] = useState([]);

    const sessionId = useMemo(() => {
        if (typeof crypto !== 'undefined' && crypto.randomUUID) {
            return crypto.randomUUID();
        }
        return `session-${Date.now()}`;
    }, []);

    const askCore = async (nextQuery) => {
        const trimmed = (nextQuery || '').trim();
        if (!trimmed) return;

        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/core/respond`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: trimmed, session_id: sessionId }),
            });

            if (!response.ok) {
                throw new Error('Core request failed');
            }

            const data = await response.json();
            setBriefing(data);
            setRecentQueries((prev) => [trimmed, ...prev.filter((q) => q !== trimmed)].slice(0, 4));
        } catch {
            setBriefing({
                ...initialBriefing,
                title: 'Core Briefing',
                answer: 'Core briefing is temporarily unavailable. Please retry in a moment.',
            });
        } finally {
            setLoading(false);
        }
    };

    const submit = (event) => {
        event.preventDefault();
        askCore(query);
    };

    if (!open) return null;

    return (
        <aside className="core-briefing-panel" aria-label="Novacept Core Briefing">
            <div className="core-briefing-header">
                <div>
                    <p className="core-panel-eyebrow">Novacept Core</p>
                    <h3>Interactive Briefing</h3>
                </div>
                <button type="button" className="core-panel-close" onClick={onClose} aria-label="Close briefing panel">
                    x
                </button>
            </div>

            <form className="core-query-form" onSubmit={submit}>
                <input
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Ask about NovaLab, engines, stack, or architecture"
                />
                <button type="submit" disabled={loading}>
                    {loading ? 'Synthesizing...' : 'Brief'}
                </button>
            </form>

            <div className="core-prompt-row">
                {starterPrompts.map((prompt) => (
                    <button key={prompt} type="button" className="core-chip" onClick={() => askCore(prompt)}>
                        {prompt}
                    </button>
                ))}
            </div>

            {recentQueries.length > 0 && (
                <div className="core-recent">
                    <p>Recent</p>
                    <div className="core-recent-row">
                        {recentQueries.map((item) => (
                            <button key={item} type="button" className="core-chip subtle" onClick={() => askCore(item)}>
                                {item}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <section className="core-briefing-content">
                <h4>{briefing.title || 'Core Briefing'}</h4>
                <p className="core-answer">{briefing.answer}</p>

                {briefing.why?.length > 0 && (
                    <div className="core-block">
                        <h5>Why This Answer</h5>
                        <ul>
                            {briefing.why.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {briefing.stack_map?.length > 0 && (
                    <div className="core-block">
                        <h5>Stack Mapping</h5>
                        <ul>
                            {briefing.stack_map.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {briefing.related_engines?.length > 0 && (
                    <div className="core-block">
                        <h5>Related Engines</h5>
                        <div className="core-engine-row">
                            {briefing.related_engines.map((engine) => (
                                <span key={engine} className="core-engine-pill">{engine}</span>
                            ))}
                        </div>
                    </div>
                )}

                {briefing.followups?.length > 0 && (
                    <div className="core-block">
                        <h5>Next Questions</h5>
                        <div className="core-prompt-row">
                            {briefing.followups.map((followup) => (
                                <button
                                    key={followup}
                                    type="button"
                                    className="core-chip"
                                    onClick={() => askCore(followup)}
                                >
                                    {followup}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {briefing.citations?.length > 0 && (
                    <div className="core-block">
                        <h5>Knowledge Sources</h5>
                        <ul>
                            {briefing.citations.map((citation) => (
                                <li key={citation.id}>
                                    {citation.title} ({citation.source})
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>
        </aside>
    );
};

export default CoreBriefingPanel;
