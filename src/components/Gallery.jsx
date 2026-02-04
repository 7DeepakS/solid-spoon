import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Gallery = ({ memories }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.memory-card');

            cards.forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    delay: i % 3 * 0.1, // Stagger grid items
                    ease: 'power3.out'
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, [memories]);

    return (
        <section className="container" ref={containerRef} style={{ paddingBottom: '4rem' }}>
            <h2 className="text-center title-script" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Mirror of Memories</h2>

            <div className="gallery-grid">
                {memories.map((memory) => (
                    <div key={memory.id} className="memory-card">
                        <div className="memory-img-wrapper">
                            <img
                                src={memory.image}
                                alt={memory.title}
                            />
                        </div>
                        <div className="memory-content text-center">
                            {memory.date && <span className="memory-date">{memory.date}</span>}
                            {memory.title && <h3 className="memory-title">{memory.title}</h3>}
                            <p className="memory-caption">{memory.caption}</p>
                            <div className="memory-heart">❤️</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
