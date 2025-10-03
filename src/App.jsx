import { useState, useEffect } from 'react';
import localforage from 'localforage';
import './App.css';
import PredictionForm from './components/PredictionForm';
import AnalysisDetails from './components/AnalysisDetails';
import PredictionButtons from './components/PredictionButtons';

const STORAGE_KEY = 'kevytic-prediction-data';

function App() {
  const [prediction, setPrediction] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [isDataSaved, setIsDataSaved] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [secondaryPrediction, setSecondaryPrediction] = useState(null);

  // Charge le pronostic depuis le stockage local au démarrage
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedData = await localforage.getItem(STORAGE_KEY);
        if (savedData) {
          setPrediction(savedData.prediction);
          setAnalysis(savedData.analysis);
          setIsDataSaved(true);
        }
      } catch (err) {
        console.error("Failed to load data from storage", err);
      }
    };
    loadData();
  }, []);

  const handleSavePrediction = async () => {
    if (prediction && analysis) {
      try {
        await localforage.setItem(STORAGE_KEY, { prediction, analysis });
        setIsDataSaved(true);
        alert('Pronostic maintenu !');
      } catch (err) {
        console.error("Failed to save data to storage", err);
        alert('Erreur lors du maintien du pronostic.');
      }
    }
  };

  const handleReleasePrediction = async () => {
    try {
      await localforage.removeItem(STORAGE_KEY);
      setPrediction(null);
      setAnalysis(null);
      setIsDataSaved(false);
      alert('Pronostic relâché !');
    } catch (err) {
      console.error("Failed to remove data from storage", err);
      alert('Erreur lors du relâchement du pronostic.');
    }
  };

  const handleNewPrediction = () => {
    setPrediction(null);
    setAnalysis(null);
    setShowAnalysis(false);
    setSecondaryPrediction(null);
  };
  
  const handleSecondaryPrediction = (type) => {
    if (!analysis) return;

    let result = '';
    let surety = 0;

    switch (type) {
      case 'goals':
        // Logique de prédiction pour les buts
        const goalProbability = 1 / analysis.odds.totalGoalsOver2_5;
        if (goalProbability > 0.5) {
          result = '+2.5 buts';
          surety = parseFloat((goalProbability * 100).toFixed(2));
        } else {
          result = '-2.5 buts';
          surety = parseFloat(((1 - goalProbability) * 100).toFixed(2));
        }
        break;
      case 'corners':
        // Logique de prédiction pour les corners (ici, c'est une simulation)
        result = '+9 corners';
        surety = 85.00; // Valeur fictive pour la démo
        break;
      default:
        break;
    }

    setSecondaryPrediction({ type: type, result: result, surety: surety });
  };

  return (
    <div className="container">
      <header className="header">
        <h1>KevyTic - Pronostics Football</h1>
        <p>Analyse de match ultra-rapide</p>
      </header>

      <main className="main-content">
        <PredictionForm 
          setPrediction={setPrediction} 
          setAnalysis={setAnalysis} 
          onNewPrediction={handleNewPrediction}
        />

        {prediction && (
          <div className="prediction-result">
            <h2>Résultat de l'analyse</h2>
            <div className="result-card">
              <p className="outcome">{prediction.prediction.outcome}</p>
              <p className="surety">{prediction.prediction.surety}% de sûreté</p>
            </div>

            <div className="persistence-buttons">
              {isDataSaved ? (
                <button onClick={handleReleasePrediction}>Relâcher le pronostic</button>
              ) : (
                <button onClick={handleSavePrediction}>Maintenir le pronostic</button>
              )}
            </div>

            <div className="action-buttons">
              <PredictionButtons onPredict={handleSecondaryPrediction} />
              <button className="details-button" onClick={() => setShowAnalysis(!showAnalysis)}>
                {showAnalysis ? "Masquer Les Analyses" : "Voir Les Analyses"}
              </button>
            </div>
            
            {secondaryPrediction && (
              <div className="secondary-prediction">
                <h3>Pronostic {secondaryPrediction.type}</h3>
                <p><strong>{secondaryPrediction.result}</strong> - {secondaryPrediction.surety}% de sûreté</p>
              </div>
            )}
            
            {showAnalysis && <AnalysisDetails analysis={analysis} />}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;