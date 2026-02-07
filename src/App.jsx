import React, { useState } from 'react';
import ValentineEntry from './components/ValentineEntry';
import ValentineQuestion from './components/ValentineQuestion';
import ValentineSuccess from './components/ValentineSuccess';
import './styles/valentine.css';

function App() {
    const [step, setStep] = useState('entry'); // entry, question, success
    const [userData, setUserData] = useState({ name: '', gender: '' });

    const handleEntryComplete = (name, gender) => {
        setUserData({ name, gender });
        setStep('question');
    };

    return (
        <div className="app">
            {step === 'entry' && (
                <ValentineEntry onComplete={handleEntryComplete} />
            )}

            {step === 'question' && (
                <ValentineQuestion
                    onYes={() => setStep('success')}
                    name={userData.name}
                    gender={userData.gender}
                />
            )}

            {step === 'success' && (
                <ValentineSuccess />
            )}
        </div>
    );
}

export default App;
