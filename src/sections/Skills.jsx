import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaBrain, FaTerminal, FaRocket, FaCogs } from 'react-icons/fa';

const SkillCard = ({ icon: Icon, title, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ y: -10, backgroundColor: 'rgba(255,255,255,0.08)' }}
        style={{
            background: 'var(--card-bg)',
            padding: '2rem',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            cursor: 'pointer'
        }}
    >
        <div style={{ fontSize: '3rem', color: 'var(--accent-color)', marginBottom: '1rem' }}>
            <Icon />
        </div>
        <h3 style={{ fontFamily: 'var(--font-main)', fontSize: '1.25rem', fontWeight: 600 }}>{title}</h3>
    </motion.div>
);

const Skills = () => {
    const skills = [
        { icon: FaPython, title: "Python Programming" },
        { icon: FaBrain, title: "Problem Solving" },
        { icon: FaCogs, title: "Logical Thinking" },
        { icon: FaTerminal, title: "System Understanding" },
        { icon: FaRocket, title: "Learning Mindset" },
    ];

    return (
        <section className="section-container">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '4rem', textAlign: 'center' }}
            >
                Core <span className="gradient-text">Capabilities</span>
            </motion.h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '2rem'
            }}>
                {skills.map((skill, index) => (
                    <SkillCard key={index} icon={skill.icon} title={skill.title} delay={index * 0.1} />
                ))}
            </div>
        </section>
    );
};

export default Skills;
