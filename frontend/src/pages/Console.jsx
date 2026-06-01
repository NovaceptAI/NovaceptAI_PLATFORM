import React from 'react';
import { useAuth } from '../auth/AuthContext';
import './Console.css';

// The platform tool launcher. Each product is a separately-deployed app mounted
// on this domain, built from one or more NovaLab engines. Links are plain hrefs
// (full-page nav into the product's own SPA).
const TOOLS = [
  {
    key: 'novastudy',
    name: 'NovaStudy',
    icon: '📓',
    engines: 'ATOM · LOGOS · NEXUS',
    description:
      'Research & learning notebook — capture sources, reason through them, and translate documents across 10 languages.',
    href: '/novastudy/',
    status: 'live',
  },
  {
    key: 'novacaller',
    name: 'NovaCaller AI',
    icon: '🎙️',
    engines: 'NEXUS · LOGOS',
    description:
      'AI calling assistant — outbound calls with role-specific personas, plus an in-house voice agent that talks in the browser or dials real phones.',
    href: '/novacaller/',
    status: 'live',
  },
  {
    key: 'novafinance',
    name: 'NovaFinance',
    icon: '🏦',
    engines: 'AURUM · NEXUS',
    description:
      'Conversational finance — the Sahakaar Digital Bank experience with Mitra AI, guided product journeys, lead capture, and a browser voice assistant.',
    href: '/novafinance/',
    status: 'live',
  },
  {
    key: 'novaestate',
    name: 'NovaEstate',
    icon: '🏡',
    engines: 'AURUM · NEXUS',
    description:
      'Conversational real estate — buy or rent homes, explore commercial spaces, and let Aria guide visitors with voice/chat, callbacks, and automated calls.',
    href: '/novaestate/',
    status: 'live',
  },
  {
    key: 'novaavatar',
    name: 'NovaAvatar',
    icon: '🪄',
    engines: 'NEXUS · ATOM',
    description:
      'Multilingual avatar & spokesperson studio — lip-sync a real person’s video into another language for greetings, marketing clips, and training.',
    href: '/novaavatar/',
    status: 'live',
  },
  {
    key: 'novapets',
    name: 'NovaPets',
    icon: '🐾',
    engines: 'NUTRA · VITA · MOTUS · NEXUS',
    description:
      'Pet care intelligence — nutrition, routines and long-term wellbeing guidance that adapts to each pet.',
    href: 'https://novapets.in',
    external: true,
    status: 'live',
  },
  {
    key: 'homeops',
    name: 'HomeOps AI',
    icon: '🏠',
    engines: 'NEXUS · LOGOS',
    description:
      'Home operations assistant — manage household tasks and routines over WhatsApp.',
    href: null,
    status: 'soon',
  },
];

export default function Console() {
  const { user, logout } = useAuth();

  return (
    <div className="np-console">
      <header className="np-console-header">
        <div>
          <div className="np-console-eyebrow">Novacept AI</div>
          <h1>Platform Console</h1>
        </div>
        <div className="np-console-user">
          {user?.email && <span className="np-console-email">{user.email}</span>}
          <button type="button" className="np-console-logout" onClick={logout}>
            Sign out
          </button>
        </div>
      </header>

      <p className="np-console-intro">
        Your tools live here. One sign-in gives you access across the platform.
      </p>

      <div className="np-tool-grid">
        {TOOLS.map((tool) => {
          const isLive = tool.status === 'live';
          const card = (
            <>
              <div className="np-tool-top">
                <span className="np-tool-icon">{tool.icon}</span>
                {!isLive && <span className="np-tool-badge">Coming soon</span>}
              </div>
              <h2>{tool.name}</h2>
              {tool.engines && <div className="np-tool-engines">NovaLab · {tool.engines}</div>}
              <p>{tool.description}</p>
              {isLive && <span className="np-tool-open">Open {tool.external ? '↗' : '→'}</span>}
            </>
          );

          return isLive ? (
            <a
              key={tool.key}
              href={tool.href}
              className="np-tool-card"
              {...(tool.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {card}
            </a>
          ) : (
            <div key={tool.key} className="np-tool-card is-disabled" aria-disabled="true">
              {card}
            </div>
          );
        })}
      </div>
    </div>
  );
}
