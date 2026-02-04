import React from 'react';
import { gsap } from 'gsap';

const Wishes = ({ wishes }) => {
    return (
        <section className="container" style={{ padding: '4rem 1rem', overflow: 'hidden' }}>
            <h2 className="text-center title-script" style={{ fontSize: '3rem', marginBottom: '2rem', color: 'var(--accent)' }}>
                Wishes from Loved Ones
            </h2>

            <div className="wishes-container glass-card" style={{ display: 'flex', gap: '2rem', padding: '2rem', overflowX: 'auto', scrollBehavior: 'smooth' }}>
                {wishes.map((wish, i) => (
                    <div key={wish.id} style={{ minWidth: '250px', background: 'rgba(255,255,255,0.6)', padding: '1.5rem', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1rem', fontStyle: 'italic' }}>"{wish.message}"</p>
                        <h4 style={{ color: 'var(--primary-dark)', fontWeight: 'bold', textAlign: 'right' }}>- {wish.name}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Wishes;
