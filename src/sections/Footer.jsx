import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            padding: '4rem 2rem',
            background: 'linear-gradient(to top, #000, rgba(0,0,0,0))'
        }}>
            <div className="section-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '2rem' }}>
                    "Turning curiosity into code,<br /> one project at a time."
                </h2>

                <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem' }}>
                    {[FaEnvelope, FaGithub, FaLinkedin].map((Icon, i) => (
                        <a key={i} href="#" style={{
                            fontSize: '1.5rem',
                            color: '#aaa',
                            transition: 'all 0.3s ease'
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = '#aaa'; e.currentTarget.style.transform = 'translateY(0)'; }}
                        >
                            <Icon />
                        </a>
                    ))}
                </div>

                <p style={{ color: '#555', fontSize: '0.9rem' }}>
                    © {new Date().getFullYear()} Kodenti Poorna Chand. All Code. No Magic.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
