import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

const ValentineSuccess = () => {
    useEffect(() => {
        // Launch confetti on mount
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="valentine-container success-container">
            <h1 className="success-title">💥 YEEES 💥</h1>

            <div className="card-container">
                <div className="image-placeholder">
                    {/* Placeholder for user image if they have one, currently using emoji/text */}
                    🥰
                </div>
                <p className="romantic-message">
                    Je savais que tu dirais oui ! <br />
                    Prépare-toi pour une soirée inoubliable...
                </p>
            </div>
        </div>
    );
};

export default ValentineSuccess;
