import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="section-container" style={{ position: 'relative' }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '3rem' }}>
                    <span className="gradient-text">The Story</span>
                </h2>

                <div className="about-content" style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(300px, 2fr) minmax(280px, 1fr)',
                    gap: '4rem',
                    alignItems: 'center',
                }}>
                    <div className="about-text" style={{
                        fontSize: '1.1rem',
                        color: '#ccc',
                        lineHeight: '1.8'
                    }}>
                        <p style={{ marginBottom: '1.5rem' }}>
                            It started with a simple question: <span style={{ color: '#fff' }}>"How does this work?"</span>
                        </p>
                        <p style={{ marginBottom: '1.5rem' }}>
                            I am <strong style={{ color: '#fff', fontSize: '1.2rem' }}>Kodenti Poorna Chand</strong>, a B.Tech Computer Science student at SRM Institute of Science and Technology. My journey isn't just about writing code; it's about understanding the logic that powers our digital world.
                        </p>
                        <p style={{ marginBottom: '1.5rem' }}>
                            I found my rhythm in <strong>Python programming</strong>. There's something artistic about writing clean, efficient scripts that solve real problems.
                            Whether it's diving into file system structures to recover lost data or building small automation utilities, I love the feeling of turning a blank terminal into a powerful tool.
                        </p>
                        <p>
                            I'm driven by curiosity—about systems, tools, and the "why" behind the "what". I don't just want to use technology; I want to understand its heartbeat.
                        </p>
                    </div>

                    <div className="about-image" style={{ position: 'relative' }}>
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            maxWidth: '400px',
                            aspectRatio: '3/4',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            margin: '0 auto',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            <img
                                src="/src/assets/profile.jpg"
                                alt="Kodenti Poorna Chand"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    filter: 'grayscale(20%) contrast(110%)',
                                    transition: 'filter 0.5s ease'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.filter = 'grayscale(0%) contrast(100%)'}
                                onMouseOut={(e) => e.currentTarget.style.filter = 'grayscale(20%) contrast(110%)'}
                            />

                            {/* Decorative elements */}
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
                                pointerEvents: 'none'
                            }}></div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
