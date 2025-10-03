import React, { useState } from 'react';
import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const PredictionForm = ({ setPrediction, setAnalysis, onNewPrediction }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState(null);

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onNewPrediction();
    setError('');
    setIsLoading(true);

    if (!imageFile) {
      setError('Veuillez d\'abord télécharger une image.');
      setIsLoading(false);
      return;
    }

    try {
      const matchData = {
        team1: "Valence",
        team2: "R. Oviedo",
        date: "30.09.2025"
      };

      const response = await axios.post(`${BACKEND_URL}/api/match/analyze`, { matchData });
      
      setPrediction(response.data);
      setAnalysis(response.data.analysisDetails);

    } catch (err) {
      console.error(err);
      setError('Erreur lors de la communication avec le serveur.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="prediction-form">
      <div className="input-group">
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="file-input"
        />
      </div>
      <button type="submit" disabled={isLoading} className="submit-button">
        {isLoading ? 'Analyse en cours...' : 'Obtenir le pronostic'}
      </button>
      {error && <p className="error-message">{error}</p>}
    </form>
  );
};

export default PredictionForm;