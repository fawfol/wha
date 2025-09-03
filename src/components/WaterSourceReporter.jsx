import React, { useState } from 'react';
import './SymptomChecker.css';

const waterSources = [
  { id: 'well', name: 'Community Well', icon: '🕳️' },
  { id: 'hand_pump', name: 'Hand Pump', icon: '🔩' },
  { id: 'river', name: 'River / Stream', icon: '🏞️' },
  { id: 'tap', name: 'Tap Water', icon: '🚰' },
];

const WaterSourceReporter = ({ onSubmit }) => {
  const [selectedSource, setSelectedSource] = useState(null);

  const handleSourceClick = (sourceId) => {
    setSelectedSource(sourceId);
    // maybe later add cclean/dirty selection here
  };

  const handleFinalSubmit = () => {
    if (!selectedSource) {
      alert('Please select a water source.'); //simple validation
      return;
    }
    //send the selected data up to  main App component
    onSubmit(selectedSource);
  };

  return (
    <div className="symptom-container">
      <h2 className="prompt-text">Where do you get your water?</h2>
      
      <div className="symptom-grid">
        {waterSources.map((source) => (
          <div
            key={source.id}
            className={`symptom-card ${selectedSource === source.id ? 'selected' : ''}`}
            onClick={() => handleSourceClick(source.id)}
          >
            <div className="symptom-icon">{source.icon}</div>
            <p className="symptom-name">{source.name}</p>
          </div>
        ))}
      </div>
      
      <button className="submit-button" onClick={handleFinalSubmit}>
        Submit Report 
      </button>
    </div>
  );
};

export default WaterSourceReporter;
