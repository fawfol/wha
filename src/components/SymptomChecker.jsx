import React, { useState } from 'react';
import './SymptomChecker.css';

// db
const allSymptoms = [
  { id: 'fever', name: 'Fever', icon: '🌡️' },
  { id: 'headache', name: 'Headache', icon: '🤕' },
  { id: 'stomach_pain', name: 'Stomach Pain', icon: '🤢' },
  { id: 'diarrhea', name: 'Diarrhea', icon: '🚽' },
  { id: 'vomiting', name: 'Vomiting', icon: '🤮' },
  { id: 'rash', name: 'Skin Rash', icon: 'ử' },
  { id: 'dizziness', name: 'Dizziness', icon: '😵' },
  { id: 'fatigue', name: 'Fatigue / Weakness', icon: '😩' },
];

const SymptomChecker = ({ onSubmit }) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const handleSymptomClick = (symptomId) => {
    // maybe playAudioFor(symptomId);

    if (selectedSymptoms.includes(symptomId)) {
      setSelectedSymptoms(selectedSymptoms.filter((id) => id !== symptomId));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptomId]);
    }
  };

  // next step fubction
  const handleNextClick = () => {
    //simple validation: ensure the user has selected at least one symptom.
    if (selectedSymptoms.length === 0) {
      alert('Please select at least one symptom before continuing.');
      return;
    }
    onSubmit(selectedSymptoms);
  };

  return (
    <div className="symptom-container">
      <h2 className="prompt-text">How are you feeling? Tap the pictures.</h2>
      
      <div className="symptom-grid">
        {/*loop through ('map' over) our list of symptoms to display each one */}
        {allSymptoms.map((symptom) => (
          <div
            key={symptom.id}
            className={`symptom-card ${selectedSymptoms.includes(symptom.id) ? 'selected' : ''}`}
            onClick={() => handleSymptomClick(symptom.id)}
          >
            <div className="symptom-icon">{symptom.icon}</div>
            {/*text label to help identify icon emo */}
            <p className="symptom-name">{symptom.name}</p>
          </div>
        ))}
      </div>
      
      <button className="submit-button" onClick={handleNextClick}>
        Next Step →
      </button>
    </div>
  );
};

export default SymptomChecker;
