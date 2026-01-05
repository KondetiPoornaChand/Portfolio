import React from 'react';
import { motion } from 'framer-motion';
import { FaTools, FaLinux, FaGitAlt, FaBug, FaDatabase, FaTerminal, FaFileCode } from 'react-icons/fa';
import { VscDebugConsole } from "react-icons/vsc";

const ToolItem = ({ icon: Icon, name }) => (
    <motion.div
        whileHover={{ scale: 1.05, color: 'var(--accent-color)' }}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            background: 'rgba(255,255,255,0.03)',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.05)',
            cursor: 'default'
        }}
    >
        <Icon size={20} />
        <span style={{ fontFamily: 'var(--font-main)', fontWeight: 500 }}>{name}</span>
    </motion.div>
);

const Tools = () => {
    const tools = [
        { icon: FaFileCode, name: "Python" },
        { icon: FaTools, name: "File Recovery Tools" },
        { icon: FaTerminal, name: "Command Line" },
        { icon: VscDebugConsole, name: "Debugging Utils" },
        { icon: FaGitAlt, name: "Git & Version Control" },
        { icon: FaBug, name: "System Analysis" },
        { icon: FaLinux, name: "Linux Basics" },
        { icon: FaDatabase, name: "Data Handling" },
    ];

    return (
        <section className="section-container">
            <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '3rem' }}
            >
                Tools & <span className="gradient-text">Technologies</span>
            </motion.h2>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                {tools.map((tool, index) => (
                    <ToolItem key={index} icon={tool.icon} name={tool.name} />
                ))}
            </div>
        </section>
    );
};

export default Tools;
