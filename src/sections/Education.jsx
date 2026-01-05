import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
    return (
        <section className="section-container" style={{ textAlign: 'center' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                style={{
                    background: 'rgba(255,255,255,0.02)',
                    padding: '4rem 2rem',
                    borderRadius: '24px',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}
            >
                <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Academic <span className="gradient-text">Pursuit</span></h2>

                <h3 style={{ fontSize: '1.5rem', fontWeight: 400, color: '#fff', marginTop: '2rem' }}>
                    SRM Institute of Science and Technology
                </h3>
                <p style={{ fontSize: '1.2rem', color: 'var(--accent-color)', margin: '0.5rem 0 1.5rem 0' }}>B.Tech in Computer Science & Engineering</p>

                <p style={{ maxWidth: '600px', margin: '0 auto', color: '#aaa' }}>
                    Focusing on practical application of concepts, exploring system-level tools, and building a strong foundation in programming logic.
                </p>
            </motion.div>
        </section>
    );
};

export default Education;
