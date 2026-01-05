import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const linkStyle = {
    fontSize: '2rem',
    color: '#aaa',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
};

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
                    <a href="mailto:kondetipoornachand@gmail.com" style={linkStyle}>
                        <FaEnvelope />
                    </a>
                    <a href="https://github.com/KondetiPoornaChand" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                        <FaGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/kondeti-poorna-chand-a25076330" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                        <FaLinkedin />
                    </a>
                </div>

                <p style={{ color: '#555', fontSize: '0.9rem' }}>
                    © {new Date().getFullYear()} Kodenti Poorna Chand. All Code. No Magic.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
