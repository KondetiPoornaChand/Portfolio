import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ title, category, description, highlights }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -5 }}
        style={{
            background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
            borderRadius: '20px',
            padding: '2.5rem',
            border: '1px solid rgba(255,255,255,0.05)',
            position: 'relative',
            overflow: 'hidden'
        }}
    >
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            background: 'linear-gradient(90deg, var(--accent-color), var(--secondary-accent))'
        }} />

        <span style={{
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: 'rgba(255,255,255,0.5)',
            display: 'block',
            marginBottom: '0.5rem'
        }}>
            {category}
        </span>

        <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{title}</h3>

        <p style={{ color: '#ccc', marginBottom: '1.5rem', lineHeight: '1.7' }}>
            {description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {highlights.map((tag, i) => (
                <span key={i} style={{
                    background: 'rgba(0, 243, 255, 0.1)',
                    color: 'var(--accent-color)',
                    padding: '0.4rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.85rem'
                }}>
                    {tag}
                </span>
            ))}
        </div>
    </motion.div>
);

const Projects = () => {
    return (
        <section className="section-container">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '4rem', textAlign: 'right' }}
            >
                Selected <span className="gradient-text">Works</span>
            </motion.h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <ProjectCard
                    title="File System Recovery Tool"
                    category="System Utility"
                    description="A deep dive into file structures, designed to understand and recover lost or corrupted files. This project challenged my understanding of how low-level data storage works."
                    highlights={["System Thinking", "Python Scripting", "Data Structures"]}
                />
                <ProjectCard
                    title="Python Utility Suite"
                    category="Automation & Tools"
                    description="A collection of scripts and tools focused on automating mundane tasks and handling data efficiently. Built with a focus on learning and experimentation."
                    highlights={["Automation", "CLI Tools", "Optimization"]}
                />
            </div>
        </section>
    );
};

export default Projects;
