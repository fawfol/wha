import React, { useState } from 'react';
import SymptomChecker from './components/SymptomChecker';
import WaterSourceReporter from './components/WaterSourceReporter';
import './App.css';

function App() {
  // State to manage which step/page we are on
  const [currentStep, setCurrentStep] = useState('symptoms'); 

  //state to store the data from all steps
  const [reportData, setReportData] = useState({
    symptoms: [],
    waterSource: null,
  });

  //function to be called by the SymptomChecker
  const handleSymptomsSubmit = (selectedSymptoms) => {
    //save the symptom data
    setReportData({ ...reportData, symptoms: selectedSymptoms });
    setCurrentStep('water');
  };

  const handleWaterSourceSubmit = (selectedSource) => {
    const finalReport = { ...reportData, waterSource: selectedSource };
    setReportData(finalReport);
    
    //             FINAL SUBMISSION LOGIC
    console.log('Final Report to be sent:', finalReport);
    alert('Thank you! Your report has been submitted.');
    
    setCurrentStep('symptoms');
  };

  return (
    <div className="App">
      {/*conditionally render the component based on the current step */}
      {currentStep === 'symptoms' && (
        <SymptomChecker onSubmit={handleSymptomsSubmit} />
      )}

      {currentStep === 'water' && (
        <WaterSourceReporter onSubmit={handleWaterSourceSubmit} />
      )}
    </div>
  );
}

export default App;
