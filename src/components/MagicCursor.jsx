import React, { useEffect, useRef } from 'react';

const MagicCursor = () => {
    const cursorRef = useRef(null);
    const particles = useRef([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            createParticle(e.clientX, e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Animation loop
        const animate = () => {
            updateParticles();
            requestAnimationFrame(animate);
        };
        animate();

        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const createParticle = (x, y) => {
        const particle = document.createElement('div');
        particle.className = 'magic-particle';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;

        // Randomize
        const size = Math.random() * 8 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = `hsl(${Math.random() * 60 + 300}, 100%, 75%)`; // Pink/Purple hues

        document.body.appendChild(particle);
        particles.current.push({
            element: particle,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5,
            life: 1
        });
    };

    const updateParticles = () => {
        for (let i = 0; i < particles.current.length; i++) {
            const p = particles.current[i];
            p.life -= 0.02;

            if (p.life <= 0) {
                p.element.remove();
                particles.current.splice(i, 1);
                i--;
            } else {
                const x = parseFloat(p.element.style.left) + p.vx;
                const y = parseFloat(p.element.style.top) + p.vy;

                p.element.style.left = `${x}px`;
                p.element.style.top = `${y}px`;
                p.element.style.opacity = p.life;
                p.element.style.transform = `scale(${p.life})`;
            }
        }
    };

    return null; // No DOM element needed, particles are appended to body
};

export default MagicCursor;
