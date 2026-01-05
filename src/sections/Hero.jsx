import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
            {/* Background Elements */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{
                        position: 'absolute',
                        top: '-20%',
                        left: '-10%',
                        width: '50vw',
                        height: '50vw',
                        background: 'radial-gradient(circle, rgba(0,243,255,0.1) 0%, rgba(0,0,0,0) 70%)',
                        borderRadius: '50%'
                    }}
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, 100, 0],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    style={{
                        position: 'absolute',
                        bottom: '-10%',
                        right: '-5%',
                        width: '60vw',
                        height: '60vw',
                        background: 'radial-gradient(circle, rgba(189,0,255,0.1) 0%, rgba(0,0,0,0) 70%)',
                        borderRadius: '50%'
                    }}
                />
            </div>

            <div className="section-container" style={{ textAlign: 'center', zIndex: 1 }}>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '1rem' }}
                >
                    Kodenti Poorna Chand
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 300, color: '#aaa', fontFamily: 'var(--font-main)' }}
                >
                    Exploring Code, Creativity, <br /> and Computer Science
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    style={{ marginTop: '4rem' }}
                >
                    <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, var(--accent-color), transparent)', margin: '0 auto' }}></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
