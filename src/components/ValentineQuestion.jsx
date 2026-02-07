
import React, { useState, useRef } from 'react';

const ValentineQuestion = ({ onYes, name, gender }) => {
    const [noPosition, setNoPosition] = useState({ top: 'auto', left: 'auto', position: 'static' });
    const [attempts, setAttempts] = useState(0);
    const [isExiting, setIsExiting] = useState(false);
    const containerRef = useRef(null);
    const noBtnRef = useRef(null);

    const getQuestionText = () => {
        const title = gender === 'F' ? 'ma Valentine' : 'mon Valentin';
        return `${name}, veux-tu être ${title} ? 💖`;
    };

    // Generate random position within container
    const moveButton = () => {
        if (!containerRef.current || !noBtnRef.current) return;

        const containerParams = containerRef.current.getBoundingClientRect();
        const btnParams = noBtnRef.current.getBoundingClientRect();

        // Calculate max allowed positions (keeping button inside container)
        const maxX = containerParams.width - btnParams.width;
        const maxY = containerParams.height - btnParams.height;

        // Generate random coordinates
        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        setNoPosition({
            position: 'absolute',
            left: `${x}px`,
            top: `${y}px`,
            transition: 'top 0.4s ease-in-out, left 0.4s ease-in-out' // Fluid and smooth
        });

        setAttempts(prev => prev + 1);
    };

    const handleYesClick = () => {
        setIsExiting(true);
        setTimeout(onYes, 1000); // Wait for animation
    };

    return (
        <div className={`valentine-container ${isExiting ? 'fade-out' : ''}`} ref={containerRef}>
            <h1>{getQuestionText()}</h1>

            <div className="buttons-container">
                <button className="btn btn-yes" onClick={handleYesClick}>
                    Oui 💘
                </button>

                <button
                    ref={noBtnRef}
                    className="btn btn-no"
                    style={noPosition}
                    onMouseEnter={moveButton}
                    onTouchStart={moveButton} // Mobile support
                >
                    Non 🙃
                </button>
            </div>

            {attempts >= 6 && (
                <p className="taunt-text">
                    Bon… on sait tous comment ça va finir 😏
                </p>
            )}
        </div>
    );
};

export default ValentineQuestion;
