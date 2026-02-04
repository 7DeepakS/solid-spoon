import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FaBirthdayCake } from 'react-icons/fa';

const Celebration = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Confetti animation (simulated with DOM elements)
            const colors = ['#ff9a9e', '#fad0c4', '#a18cd1', '#fbc2eb', '#4facfe'];

            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'absolute';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.borderRadius = '50%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = `${Math.random() * 100}%`;
                confetti.style.top = '-20px';
                containerRef.current.appendChild(confetti);

                gsap.to(confetti, {
                    y: window.innerHeight,
                    x: 'random(-50, 50)',
                    rotation: 'random(0, 360)',
                    duration: 'random(3, 8)',
                    repeat: -1,
                    delay: 'random(0, 5)',
                    ease: 'none'
                });
            }

            // Cake float
            gsap.to('.cake-icon', {
                y: -20,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

            // Text reveal
            gsap.from('.celebrate-text', {
                scrollTrigger: {
                    trigger: '.celebrate-text',
                    start: 'top 80%',
                },
                scale: 0.5,
                opacity: 0,
                duration: 1,
                ease: 'back.out(1.7)'
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="full-screen flex-center flex-col relative overflow-hidden"
            style={{ background: 'linear-gradient(to bottom, #fff, #fdfbfd)', minHeight: '60vh' }}>

            <div className="text-center relative z-10">
                <div className="cake-icon flex-center mb-4" style={{ fontSize: '6rem', color: '#ff9a9e' }}>
                    <FaBirthdayCake />
                </div>
                <div className="celebrate-text">
                    <h2 className="title-script" style={{ fontSize: '4rem', marginBottom: '1rem' }}>Let's Celebrate!</h2>
                    <p className="text-lg" style={{ maxWidth: '500px', margin: '0 auto', color: '#666' }}>
                        Here implies to a year filled with love, laughter, and magical moments. You deserve the best!
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Celebration;
