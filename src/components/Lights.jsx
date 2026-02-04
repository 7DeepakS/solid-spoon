import React, { useState } from 'react';
import { gsap } from 'gsap';
import { FaLightbulb } from 'react-icons/fa';

const Lights = ({ onLightsOn }) => {
    const [isOn, setIsOn] = useState(false);

    const handleToggle = () => {
        setIsOn(true);

        // Animate the "lights on" effect
        gsap.to('.lights-overlay', {
            opacity: 0,
            duration: 2,
            ease: 'power2.inOut',
            onComplete: onLightsOn
        });
    };

    return (
        <div className={`lights-overlay fixed full-screen flex-center flex-col ${isOn ? 'lights-off' : ''}`}>
            {!isOn && (
                <div className="text-center">
                    <h2 className="lights-title">
                        It's a bit dark in here...
                    </h2>
                    <button
                        onClick={handleToggle}
                        className="btn"
                        style={{ padding: '15px 40px', background: 'linear-gradient(135deg, #ff00cc, #333399)', color: 'white', position: 'relative', zIndex: 100 }}
                    >
                        <FaLightbulb /> Turn the Lights On ✨
                    </button>
                </div>
            )}
        </div>
    );
};

export default Lights;
