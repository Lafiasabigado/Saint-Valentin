import React, { useState } from 'react';

const ValentineEntry = ({ onComplete }) => {
    const [name, setName] = useState('');
    const [gender, setGender] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) {
            setError('Comment dois-je t\'appeler ? 🥺');
            return;
        }
        if (!gender) {
            setError('Dis-moi si tu es un Valentin ou une Valentine ? 👉👈');
            return;
        }
        onComplete(name, gender);
    };

    return (
        <div className="valentine-container entry-container">
            <div className="entry-card">
                <h1 className="entry-title">Hello toi ! 👋</h1>
                <p className="entry-subtitle">Avant de commencer...</p>

                <form onSubmit={handleSubmit} className="entry-form">
                    <div className="input-group">
                        <label>Ton petit nom</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ex: Loulou"
                            className="name-input"
                            autoFocus
                        />
                    </div>

                    <div className="input-group">
                        <label>Tu es...</label>
                        <div className="gender-options">
                            <button
                                type="button"
                                className={`gender-btn ${gender === 'M' ? 'selected' : ''}`}
                                onClick={() => setGender('M')}
                            >
                                👦 Un Garçon
                            </button>
                            <button
                                type="button"
                                className={`gender-btn ${gender === 'F' ? 'selected' : ''}`}
                                onClick={() => setGender('F')}
                            >
                                👧 Une Fille
                            </button>
                        </div>
                    </div>

                    {error && <p className="error-msg">{error}</p>}

                    <button type="submit" className="btn btn-yes start-btn">
                        C'est parti ! 🚀
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ValentineEntry;
