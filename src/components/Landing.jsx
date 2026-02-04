import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FaHeart } from 'react-icons/fa';

const Landing = ({ onStart, data }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const btnRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Background gradient animation
            gsap.to(containerRef.current, {
                backgroundPosition: '200% center',
                duration: 20,
                repeat: -1,
                ease: 'linear'
            });

            // Title entry
            gsap.from(titleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1.5,
                ease: 'power3.out',
                delay: 0.5
            });

            // Heart particles float up
            gsap.to('.heart-particle', {
                y: -window.innerHeight,
                rotation: 'random(-90, 90)',
                duration: 'random(3, 6)',
                repeat: -1,
                ease: 'none',
                stagger: {
                    amount: 5,
                    from: "random"
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className="landing-container full-screen flex-center flex-col relative overflow-hidden"
        >
            {/* Background Particles */}
            {[...Array(20)].map((_, i) => (
                <FaHeart
                    key={i}
                    className="heart-particle absolute"
                    style={{
                        left: `${Math.random() * 100}%`,
                        bottom: '-10%',
                        fontSize: `${Math.random() * 20 + 10}px`,
                        color: 'rgba(255, 255, 255, 0.4)',
                        pointerEvents: 'none'
                    }}
                />
            ))}

            <div className="landing-content Glass-card text-center" style={{ padding: '40px', maxWidth: '600px', background: 'rgba(255,255,255,0.1)', position: 'relative', zIndex: 100 }}>
                <h1 ref={titleRef}>
                    {data?.landingMessage || "Happy Birthday"}
                </h1>
                <p>
                    {data?.landingSubtext || "A special surprise just for you"}
                </p>
                <button
                    ref={btnRef}
                    onClick={onStart}
                    className="btn fade-in-up"
                    style={{ marginTop: '20px' }}
                >
                    Begin Your Surprise 💖
                </button>
            </div>
        </div>
    );
};

export default Landing;
