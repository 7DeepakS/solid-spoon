import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaHeart } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const SpecialWish = () => {
    const sectionRef = useRef(null);
    const cardRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(cardRef.current, {
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out"
            });

            gsap.to('.floating-heart', {
                y: -15,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="container" style={{ padding: '6rem 1rem' }}>
            <div
                ref={cardRef}
                className="glass-card"
                style={{
                    padding: '3rem',
                    margin: '0 auto',
                    maxWidth: '700px',
                    textAlign: 'center',
                    background: 'rgba(255, 255, 255, 0.4)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.05)',
                    borderRadius: '24px'
                }}
            >
                <div className="floating-heart" style={{ fontSize: '3rem', color: '#ff4d4d', marginBottom: '1.5rem' }}>
                    <FaHeart />
                </div>

                <h2 className="title-script" style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>
                    To My Dearest ❤️
                </h2>

                <p style={{
                    fontSize: '1.25rem',
                    lineHeight: '1.8',
                    color: '#444',
                    fontStyle: 'italic',
                    fontFamily: "'Inter', sans-serif"
                }}>
                    "To the most beautiful soul I know, Happy Birthday! Every moment spent with you feels like a beautiful dream come true. Your laughter is my favorite melody, and your love is the greatest gift I’ve ever received. Today, I want to celebrate not just your birthday, but the incredible person you are. Here’s to many more years of holding hands, sharing dreams, and loving you more with every passing second."
                </p>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                    <span style={{ padding: '8px 16px', background: 'var(--primary)', color: 'white', borderRadius: '20px', fontSize: '0.9rem' }}>#Soulmate</span>
                    <span style={{ padding: '8px 16px', background: 'var(--accent)', color: 'white', borderRadius: '20px', fontSize: '0.9rem' }}>#BirthdayQueen</span>
                </div>
            </div>
        </section>
    );
};

export default SpecialWish;
