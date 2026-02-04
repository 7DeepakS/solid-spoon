import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Letter = ({ data }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        gsap.from(cardRef.current, {
            scrollTrigger: {
                trigger: cardRef.current,
                start: "top 75%",
            },
            scale: 0.8,
            opacity: 0,
            rotation: 2,
            duration: 1.5,
            ease: "elastic.out(1, 0.7)"
        });
    }, []);

    return (
        <section className="container" style={{ paddingBottom: '8rem' }}>
            <div
                ref={cardRef}
                className="glass-card letter-card"
                style={{ padding: '3rem', margin: '0 auto', maxWidth: '800px' }}
            >
                {/* Decorative blobs */}
                <div className="absolute" style={{ top: '-20px', left: '-20px', width: '50px', height: '50px', background: '#fad0c4', borderRadius: '50%', filter: 'blur(20px)', zIndex: -1 }}></div>
                <div className="absolute" style={{ bottom: '-20px', right: '-20px', width: '60px', height: '60px', background: '#a18cd1', borderRadius: '50%', filter: 'blur(20px)', zIndex: -1 }}></div>

                <h2 className="title-script" style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#d81b60' }}>{data?.letterTitle || "My Dearest,"}</h2>

                <div className="letter-text text-lg" style={{ fontFamily: 'Georgia, serif', color: '#444' }}>
                    {data?.letterContent?.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>

                <div style={{ marginTop: '2rem', textAlign: 'right' }}>
                    <p className="title-script" style={{ fontSize: '2rem', color: '#d81b60' }}>{data?.outroMessage}</p>
                </div>
            </div>
        </section>
    );
};

export default Letter;
