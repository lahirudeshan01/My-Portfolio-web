import { useState, useEffect, useRef } from 'react';
import './App.css';

/* ─── Design Tokens ───────────────────────────────────────── */
const C = {
  bg:      '#FBFBFD',
  text:    '#1D1D1F',
  accent:  '#F57C00',
  muted:   '#3A3A3C',
  divider: 'rgba(0,0,0,0.10)',
  card:    '#F2F2F7',
};

/* ─── Scroll Reveal Hook ──────────────────────────────────── */
function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, ...options }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

/* ════════════════════════════════════════════════════════════
   NAVBAR
   ════════════════════════════════════════════════════════════ */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        backgroundColor: 'rgba(251,251,253,0.80)',
        borderBottom: '1px solid rgba(0,0,0,0.07)',
      }}
    >
      {/* ── Logo ── */}
      <a
        href="#"
        style={{
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: '0.18em',
          color: C.accent,
          userSelect: 'none',
          textDecoration: 'none',
        }}
      >
        LDG
      </a>

      {/* ── Desktop Links + Badge ── */}
      <div className="nav-desktop">
        {['Work', 'About', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="nav-link"
            style={{
              color: C.muted,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: '0.02em',
              transition: 'color 0.3s ease',
            }}
          >
            {item}
          </a>
        ))}

        {/* Availability badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            aria-hidden="true"
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#30D158',
              display: 'inline-block',
              animation: 'dotBlink 2.5s ease-in-out infinite',
            }}
          />
          <span
            style={{
              fontSize: 13,
              color: C.muted,
              fontWeight: 400,
              whiteSpace: 'nowrap',
            }}
          >
            Available for Internship
          </span>
        </div>
      </div>

      {/* ── Hamburger ── */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        <span
          style={{
            display: 'block',
            width: 22,
            height: 1.5,
            background: C.text,
            transition: 'transform 0.3s ease',
            transform: menuOpen
              ? 'rotate(45deg) translate(4.5px, 4.5px)'
              : 'none',
          }}
        />
        <span
          style={{
            display: 'block',
            width: 22,
            height: 1.5,
            background: C.text,
            transition: 'opacity 0.3s ease',
            opacity: menuOpen ? 0 : 1,
          }}
        />
        <span
          style={{
            display: 'block',
            width: 22,
            height: 1.5,
            background: C.text,
            transition: 'transform 0.3s ease',
            transform: menuOpen
              ? 'rotate(-45deg) translate(4.5px, -4.5px)'
              : 'none',
          }}
        />
      </button>

      {/* ── Mobile Dropdown ── */}
      <div
        className={`nav-mobile${menuOpen ? ' open' : ''}`}
        style={{
          position: 'absolute',
          top: 60,
          left: 0,
          right: 0,
          flexDirection: 'column',
          padding: '20px 32px 28px',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          backgroundColor: 'rgba(251,251,253,0.97)',
          borderBottom: `1px solid ${C.divider}`,
          gap: 20,
        }}
      >
        {['Work', 'About', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
            style={{
              color: C.muted,
              textDecoration: 'none',
              fontSize: 18,
              fontWeight: 400,
              letterSpacing: '0.02em',
              transition: 'color 0.3s ease',
            }}
          >
            {item}
          </a>
        ))}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            paddingTop: 12,
            borderTop: `1px solid ${C.divider}`,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#30D158',
              display: 'inline-block',
            }}
          />
          <span style={{ fontSize: 13, color: C.muted }}>
            Available for Internship
          </span>
        </div>
      </div>
    </nav>
  );
}

/* ════════════════════════════════════════════════════════════
   HERO
   ════════════════════════════════════════════════════════════ */
function Hero({ mounted }) {
  const words = 'Building things I wish existed.'.split(' ');

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '100px 24px 80px',
      }}
    >
      {/* Radial pulse glow — Apple Intelligence-style */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 'min(72vw, 820px)',
          height: 'min(72vw, 820px)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0,113,227,0.09) 0%, rgba(0,113,227,0.03) 45%, transparent 70%)',
          pointerEvents: 'none',
          animation: 'pulseBg 7s ease-in-out infinite',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 880,
          width: '100%',
        }}
      >
        {/* Eyebrow */}
        <p
          className={`hero-eyebrow${mounted ? ' mounted-item' : ''}`}
          style={{
            fontSize: 11,
            letterSpacing: '0.22em',
            color: C.muted,
            textTransform: 'uppercase',
            marginBottom: 36,
            fontWeight: 500,
          }}
        >
          Software Engineering · SLIIT
        </p>

        {/* Main headline — word-by-word stagger */}
        <h1
          style={{
            fontSize: 'clamp(48px, 8.5vw, 96px)',
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: C.text,
            marginBottom: 32,
          }}
        >
          {words.map((word, i) => (
            <span
              key={i}
              className={`hero-word${mounted ? ' mounted-word' : ''}`}
              style={{
                '--delay': `${0.4 + i * 0.16}s`,
                marginRight: i < words.length - 1 ? '0.27em' : 0,
              }}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* Sub-headline */}
        <p
          className={`hero-sub${mounted ? ' mounted-item' : ''}`}
          style={{
            fontSize: 'clamp(16px, 2.2vw, 21px)',
            fontWeight: 400,
            color: C.muted,
            lineHeight: 1.72,
            maxWidth: 560,
            margin: '0 auto 52px',
            '--delay': '1.35s',
          }}
        >
          I design and build user-focused web applications with a passion for UI/UX and frontend development.
        </p>

        {/* CTA Buttons */}
        <div
          className={`hero-ctas cta-group${mounted ? ' mounted-item' : ''}`}
          style={{
            display: 'flex',
            gap: 14,
            justifyContent: 'center',
            flexWrap: 'wrap',
            '--delay': '1.65s',
          }}
        >
          <a
            href="#work"
            className="btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '14px 30px',
              borderRadius: 980,
              backgroundColor: C.accent,
              color: '#ffffff',
              textDecoration: 'none',
              fontSize: 15,
              fontWeight: 400,
              letterSpacing: '0.01em',
              transition: 'background-color 0.3s ease, transform 0.3s ease',
              whiteSpace: 'nowrap',
            }}
          >
            See My Work&nbsp;&rarr;
          </a>
          <a
            href="/cv.pdf"
            download
            className="btn-secondary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '14px 30px',
              borderRadius: 980,
              border: '1px solid rgba(0,0,0,0.22)',
              color: C.text,
              textDecoration: 'none',
              fontSize: 15,
              fontWeight: 400,
              letterSpacing: '0.01em',
              transition: 'background-color 0.3s ease, border-color 0.3s ease',
              whiteSpace: 'nowrap',
            }}
          >
            Download CV
          </a>
        </div>
      </div>

      {/* ── Scroll Down Indicator ── */}
      <div
        aria-label="Scroll down"
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          opacity: 0.5,
          animation: 'scrollBobIn 1.2s cubic-bezier(0.16,1,0.3,1) 2.4s both',
        }}
      >
        <span
          style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: C.muted,
            fontWeight: 500,
          }}
        >
          Scroll
        </span>
        {/* Pill track + bouncing dot */}
        <div
          style={{
            width: 22,
            height: 36,
            borderRadius: 11,
            border: `1.5px solid ${C.muted}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 5,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 4,
              height: 4,
              borderRadius: '50%',
              backgroundColor: C.muted,
              animation: 'scrollDot 1.6s cubic-bezier(0.45,0,0.55,1) infinite',
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   SKILLS MARQUEE STRIP
   ════════════════════════════════════════════════════════════ */

/* Reusable React atom icon (React + React Native) */
function ReactAtom({ color = '#61DAFB', size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill={color} />
      <ellipse cx="12" cy="12" rx="10.8" ry="3.9" stroke={color} strokeWidth="1.35" />
      <ellipse cx="12" cy="12" rx="10.8" ry="3.9" stroke={color} strokeWidth="1.35" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10.8" ry="3.9" stroke={color} strokeWidth="1.35" transform="rotate(120 12 12)" />
    </svg>
  );
}

const SKILLS = [
  {
    label: 'MongoDB',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#47A248" d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.051-1.633-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" />
      </svg>
    ),
  },
  {
    label: 'Express.js',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#353535" />
        <path fill="#ffffff" d="M3.5 14.5l4-5-4-5h2l3 3.75 3-3.75h2l-4 5 4 5h-2l-3-3.75-3 3.75z" />
        <path fill="#ffffff" d="M14 9.5h6v1.5h-4.5v1.5h4v1.5h-4v1.5H20V17h-6z" />
      </svg>
    ),
  },
  {
    label: 'React',
    icon: () => <ReactAtom />,
  },
  {
    label: 'Node.js',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#339933" d="M12 1.85L2.25 7.5v9L12 22.15l9.75-5.65v-9L12 1.85zM12 4.1l7.5 4.34v8.68L12 21.46l-7.5-4.34V8.44L12 4.1z" />
        <path fill="#339933" d="M10.5 7.5h1.5v5.5h-1.5zm2.5 0H14l1.5 3.5L17 7.5h1.5l-2.5 5.5h-1z" />
      </svg>
    ),
  },
  {
    label: 'JavaScript',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="3" fill="#F7DF1E" />
        <path fill="#323330" d="M6 16.5c.4.7 1 1.2 2 1.2 1.1 0 1.7-.5 1.7-1.3 0-.9-.7-1.2-1.8-1.7l-.6-.3C5.7 14 5 13.2 5 11.8c0-1.5 1.1-2.7 2.9-2.7 1.3 0 2.2.5 2.8 1.5l-1.5 1c-.3-.5-.7-.8-1.3-.8-.6 0-1 .4-1 .9 0 .6.4.9 1.4 1.3l.6.3c1.7.7 2.5 1.5 2.5 3 0 1.7-1.3 2.9-3.3 2.9-1.8 0-3-.9-3.6-2.1l1.5-.6zm7.5-7.3h1.8v5.8c0 2.7-1.3 3.7-3.1 3.7-.5 0-1.2-.1-1.6-.4l.3-1.6c.3.2.7.3 1.1.3.8 0 1.5-.4 1.5-1.9V9.2z" />
      </svg>
    ),
  },
  {
    label: 'Java',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#007396" d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573" />
        <path fill="#ea2d2e" d="M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118" />
        <path fill="#007396" d="M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627" />
        <path fill="#ea2d2e" d="M9.734 23.924c4.322.277 10.959-.153 11.116-2.19 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.631" />
      </svg>
    ),
  },
  {
    label: 'Jira',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#0052CC" d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.004-1.005z" />
        <path fill="#2684FF" d="M6.009 6.006H17.58a5.218 5.218 0 0 1-5.232 5.216h-2.13v2.056A5.215 5.215 0 0 1 5.005 18.52V7.01a1.005 1.005 0 0 1 1.004-1.005z" />
        <path fill="#2684FF" d="M11.877.5H.306a5.215 5.215 0 0 0 5.217 5.232h2.126V7.78a5.215 5.215 0 0 0 5.233 5.233V1.505A1.003 1.003 0 0 0 11.877.5z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" fill="#181717" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: 'Figma',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#0ACF83" d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4z" />
        <path fill="#A259FF" d="M4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" />
        <path fill="#F24E1E" d="M4 4c0-2.208 1.792-4 4-4h4v8H8C5.792 8 4 6.208 4 4z" />
        <path fill="#FF7262" d="M12 0h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0z" />
        <path fill="#1ABCFE" d="M20 12c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4z" />
      </svg>
    ),
  },
  {
    label: 'VS Code',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#007ACC" d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 19.993V4.007a1.5 1.5 0 0 0-.85-1.42zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
      </svg>
    ),
  },
  {
    label: 'Docker',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#2496ED" d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.186.186 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" />
      </svg>
    ),
  },
  {
    label: 'Postman',
    icon: () => (
      <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#FF6C37" d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643 4.453-4.453a.858.858 0 1 0-1.115-1.302L9.26 9.795l-.932-.932a.062.062 0 0 1 0-.088l4.793-4.794a3.695 3.695 0 0 1 5.23 5.23l-.993.993-.02-.02a.854.854 0 0 0 .66-1.6zm-7.547 7.547a3.695 3.695 0 0 1-5.164-5.227l.998-.997.01.01a.856.856 0 0 0-.04 1.19.857.857 0 0 0 .6.25.855.855 0 0 0 .601-.252l4.453-4.453.307.307.643.643-4.453 4.453a.858.858 0 1 0 1.115 1.302l4.08-4.08.932.932a.062.062 0 0 1 0 .088l-3.082 3.082zm7.665-2.079a.856.856 0 0 0-.01-1.19.856.856 0 0 0-1.19-.01l-5.76 5.76a.856.856 0 1 0 1.2 1.2l5.76-5.76z" />
      </svg>
    ),
  },
  {
    label: 'React Native',
    icon: () => <ReactAtom color="#61DAFB" />,
  },
];

function SkillsMarquee() {
  const doubled = [...SKILLS, ...SKILLS];

  return (
    <div
      aria-hidden="true"
      style={{
        padding: '26px 0',
        borderTop: `1px solid ${C.divider}`,
        borderBottom: `1px solid ${C.divider}`,
        overflow: 'hidden',
        position: 'relative',
        maskImage:
          'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
      }}
    >
      <div className="marquee-track">
        {doubled.map((skill, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              padding: '0 28px',
              whiteSpace: 'nowrap',
              color: C.muted,
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.06em',
            }}
          >
            {skill.icon()}
            <span style={{ textTransform: 'uppercase' }}>{skill.label}</span>
            <span style={{ marginLeft: 28, opacity: 0.15, fontSize: 22 }}>·</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   ABOUT TEASER
   ════════════════════════════════════════════════════════════ */
const STATS = [
  { value: '10+', label: 'Projects' },
  { value: '25+', label: 'learning modules'   },
  { value: '1',  label: 'Focus: User-first'  },
];

function About() {
  const [textRef, textVisible] = useScrollReveal();
  const [photoRef, photoVisible] = useScrollReveal();
  const [statsRef, statsVisible] = useScrollReveal();

  return (
    <section
      id="about"
      style={{
        padding: '120px 32px',
        maxWidth: 960,
        margin: '0 auto',
      }}
    >
      {/* ── Top row: text left · photo right ── */}
      <div
        className="about-grid"
        style={{
          display: 'flex',
          gap: 40,
          alignItems: 'center',
          marginBottom: 48,
        }}
      >
        {/* Left: Narrative */}
        <div
          ref={textRef}
          className={`reveal${textVisible ? ' visible' : ''}`}
          style={{ flex: '1 1 0', minWidth: 0 }}
        >
          <h2
            style={{
              fontSize: 'clamp(34px, 4vw, 48px)',
              fontWeight: 700,
              color: C.text,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              marginBottom: 24,
            }}
          >
            Hi, I&apos;m Lahiru.
          </h2>
          <p
            style={{
              fontSize: 17,
              fontWeight: 400,
              color: C.muted,
              lineHeight: 1.8,
              maxWidth: 460,
            }}
          >
            Software Engineering undergraduate at SLIIT with a focus on UI/UX
            and frontend development. I enjoy building real-world applications,
            solving problems, and thinking through products from a user
            perspective. I often take the lead in projects, helping teams move
            ideas into working solutions.
          </p>
        </div>

        {/* Right: Profile photo */}
        <div
          ref={photoRef}
          className={`reveal${photoVisible ? ' visible' : ''}`}
          style={{
            flexShrink: 0,
            width: 'clamp(180px, 20vw, 260px)',
            aspectRatio: '3 / 4',
            borderRadius: 28,
            overflow: 'hidden',
            transitionDelay: '120ms',
          }}
        >
          <img
            src="/profile.png"
            alt="Lahiru Deshan Gamage"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              display: 'block',
            }}
          />
        </div>
      </div>

      {/* ── Bottom row: horizontal stats ── */}
      <div
        ref={statsRef}
        style={{
          display: 'flex',
          gap: 0,
          borderTop: `1px solid ${C.divider}`,
          paddingTop: 40,
        }}
      >
        {STATS.map((stat, i) => (
          <div
            key={i}
            className={`reveal${statsVisible ? ' visible' : ''}`}
            style={{
              flex: '1 1 0',
              paddingLeft: i === 0 ? 0 : 48,
              borderLeft: i === 0 ? 'none' : `1px solid ${C.divider}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              transitionDelay: `${i * 150}ms`,
            }}
          >
            <span
              style={{
                fontSize: 'clamp(40px, 4.5vw, 64px)',
                fontWeight: 700,
                color: C.text,
                lineHeight: 1,
                letterSpacing: '-0.035em',
              }}
            >
              {stat.value}
            </span>
            <span
              style={{
                fontSize: 14,
                color: C.muted,
                fontWeight: 400,
                letterSpacing: '0.04em',
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   FEATURED PROJECT CARD
   ════════════════════════════════════════════════════════════ */
function FeaturedProject() {
  const [labelRef, labelVisible] = useScrollReveal();
  const [cardRef, cardVisible] = useScrollReveal();

  return (
    <section
      id="work"
      style={{
        padding: '0 32px 140px',
        maxWidth: 1160,
        margin: '0 auto',
      }}
    >
      {/* Section label */}
      <p
        ref={labelRef}
        className={`reveal${labelVisible ? ' visible' : ''}`}
        style={{
          fontSize: 11,
          letterSpacing: '0.22em',
          color: C.muted,
          textTransform: 'uppercase',
          marginBottom: 24,
          fontWeight: 500,
        }}
      >
        Featured Work
      </p>

      {/* Card */}
      <div
        ref={cardRef}
        className="project-card"
        style={{
          backgroundColor: C.card,
          borderRadius: 24,
          padding: 'clamp(32px, 4vw, 56px)',
          display: 'flex',
          gap: 'clamp(28px, 4vw, 64px)',
          alignItems: 'center',
          transition: 'transform 0.4s ease',
          cursor: 'default',
        }}
      >
        {/* Left: Project Info */}
        <div style={{ flex: '1 1 0', minWidth: 0 }}>
          <p
            className={`reveal${cardVisible ? ' visible' : ''}`}
            style={{
              fontSize: 11,
              letterSpacing: '0.16em',
              color: C.muted,
              textTransform: 'uppercase',
              marginBottom: 16,
              fontWeight: 500,
              transitionDelay: '0ms',
            }}
          >
            Case Study &mdash; 2025
          </p>
          <h3
            className={`reveal${cardVisible ? ' visible' : ''}`}
            style={{
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 600,
              color: C.text,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              marginBottom: 16,
              transitionDelay: '80ms',
            }}
          >
            UI / UX Design System
          </h3>
          <p
            className={`reveal${cardVisible ? ' visible' : ''}`}
            style={{
              fontSize: 16,
              fontWeight: 400,
              color: C.muted,
              lineHeight: 1.74,
              marginBottom: 28,
              maxWidth: 420,
              transitionDelay: '160ms',
            }}
          >
            A comprehensive design system and component library built for
            scale — ensuring visual consistency across every touchpoint of a
            product.
          </p>

          {/* Tech tags */}
          <div
            style={{
              display: 'flex',
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 32,
            }}
          >
            {['React', 'Figma', 'CSS Modules'].map((tag, i) => (
              <span
                key={tag}
                className={`reveal${cardVisible ? ' visible' : ''}`}
                style={{
                  padding: '5px 14px',
                  borderRadius: 980,
                  border: '1px solid rgba(0,0,0,0.16)',
                  color: C.muted,
                  fontSize: 12,
                  fontWeight: 400,
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                  transitionDelay: `${240 + i * 50}ms`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            className={`reveal${cardVisible ? ' visible' : ''}`}
            style={{ transitionDelay: '390ms', display: 'inline-block' }}
          >
            <a
              href="#"
              className="case-study-link"
              style={{
                color: C.accent,
                textDecoration: 'none',
                fontSize: 15,
                fontWeight: 400,
                letterSpacing: '0.01em',
                transition: 'opacity 0.3s ease',
              }}
            >
              View Case Study &rarr;
            </a>
          </div>
        </div>

        {/* Right: Mockup Placeholder (CSS shapes, no image) */}
        <div
          className={`project-mockup reveal-scale${cardVisible ? ' visible' : ''}`}
          style={{
            flexShrink: 0,
            width: 'clamp(140px, 26vw, 300px)',
            aspectRatio: '16 / 10',
            borderRadius: 18,
            background:
              'linear-gradient(145deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.03) 100%)',
            border: '1px solid rgba(0,0,0,0.10)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            padding: 20,
            transitionDelay: '150ms',
          }}
        >
          {/* Skeleton UI lines */}
          <div
            style={{
              width: '80%',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div
              style={{
                height: 5,
                borderRadius: 3,
                background: 'rgba(0,0,0,0.12)',
                width: '58%',
              }}
            />
            <div
              style={{
                height: 5,
                borderRadius: 3,
                background: 'rgba(0,0,0,0.08)',
                width: '88%',
              }}
            />
            <div
              style={{
                height: 5,
                borderRadius: 3,
                background: 'rgba(0,0,0,0.06)',
                width: '72%',
              }}
            />
          </div>
          {/* Skeleton block */}
          <div
            style={{
              marginTop: 6,
              width: '80%',
              height: '40%',
              borderRadius: 8,
              background: 'rgba(0,0,0,0.06)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
/* ════════════════════════════════════════════════════════════
   FOOTER CTA STRIP
   ════════════════════════════════════════════════════════════ */
const linkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 9,
  color: '#86868B',
  textDecoration: 'none',
  fontSize: 14,
  fontWeight: 400,
  transition: 'color 0.3s ease',
  letterSpacing: '0.02em',
};

function Divider() {
  return (
    <span aria-hidden="true" style={{ color: 'rgba(255,255,255,0.15)', fontSize: 20, lineHeight: 1 }}>
      |
    </span>
  );
}

function Footer() {
  const [footerRef, footerVisible] = useScrollReveal();
  const darkMuted = '#86868B';
  return (
    <footer
      ref={footerRef}
      id="contact"
      style={{
        background: '#000000',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '120px 24px 64px',
        textAlign: 'center',
      }}
    >
      <h2
        className={`reveal${footerVisible ? ' visible' : ''}`}
        style={{
          fontSize: 'clamp(32px, 5.5vw, 64px)',
          fontWeight: 200,
          color: '#F5F5F7',
          letterSpacing: '-0.025em',
          marginBottom: 16,
          lineHeight: 1.08,
          transitionDelay: '0ms',
        }}
      >
        Let&apos;s build something great.
      </h2>
      <p
        className={`reveal${footerVisible ? ' visible' : ''}`}
        style={{
          fontSize: 16,
          color: darkMuted,
          fontWeight: 400,
          lineHeight: 1.65,
          marginBottom: 36,
          transitionDelay: '120ms',
        }}
      >
        Open to internship opportunities in Sri Lanka &amp; remote.
      </p>

      {/* CTA Button */}
      <div
        className={`reveal${footerVisible ? ' visible' : ''}`}
        style={{ transitionDelay: '240ms', display: 'inline-block', marginBottom: 72 }}
      >
        <a
          href="mailto:glahirudeshan@gmail.com"
          className="btn-primary"
          style={{
            display: 'inline-block',
            padding: '14px 36px',
            borderRadius: 980,
            background: '#F57C00',
            color: '#fff',
            fontSize: 15,
            fontWeight: 500,
            textDecoration: 'none',
            letterSpacing: '0.01em',
            transition: 'background 0.2s ease',
          }}
        >
          Contact Me
        </a>
      </div>

      {/* Social / Contact links */}
      <div
        className={`reveal${footerVisible ? ' visible' : ''}`}
        style={{
          display: 'flex',
          gap: 32,
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 80,
          flexWrap: 'wrap',
          transitionDelay: '360ms',
        }}
      >
        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/lahiru-deshan-gamage-104b58373"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
          style={linkStyle}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          LinkedIn
        </a>

        <Divider />

        {/* GitHub */}
        <a
          href="https://github.com/lahirudeshan01"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
          style={linkStyle}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          GitHub
        </a>

        <Divider />

        {/* Instagram */}
        <a
          href="https://www.instagram.com/lahiru_o1?igsh=MTZzOXlsY2hkaDJtNQ=="
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
          style={linkStyle}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
          </svg>
          Instagram
        </a>

        <Divider />

        {/* Facebook */}
        <a
          href="https://www.facebook.com/share/1Ch8dNWgnC/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
          style={linkStyle}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.791-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
          </svg>
          Facebook
        </a>

        <Divider />

        {/* Email */}
        <a
          href="mailto:glahirudeshan@gmail.com"
          className="footer-link"
          style={linkStyle}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          Email
        </a>
      </div>

      <p
        style={{
          fontSize: 12,
          color: 'rgba(134,134,139,0.6)',
          fontWeight: 400,
          letterSpacing: '0.04em',
        }}
      >
        &copy; 2026 Lahiru Deshan Gamage. All rights reserved.
      </p>
    </footer>
  );
}

/* ════════════════════════════════════════════════════════════
   APP ROOT
   ════════════════════════════════════════════════════════════ */
export default function App() {
  const [mounted, setMounted] = useState(false);

  // Trigger entrance animations after first paint
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>
      <Navbar />
      <Hero mounted={mounted} />
      <SkillsMarquee />
      <About />
      <FeaturedProject />
      <Footer />
    </div>
  );
}
