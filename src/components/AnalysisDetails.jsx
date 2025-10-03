import React from 'react';

const AnalysisDetails = ({ analysis }) => {
  if (!analysis) {
    return null;
  }

  return (
    <div className="analysis-details">
      <h3>Détails de l'analyse</h3>
      
      <h4>Cotes des bookmakers</h4>
      <ul>
        <li>Victoire à domicile : {analysis.odds.homeWin}</li>
        <li>Match nul : {analysis.odds.draw}</li>
        <li>Victoire à l'extérieur : {analysis.odds.awayWin}</li>
        <li>Plus de 2.5 buts : {analysis.odds.totalGoalsOver2_5}</li>
        <li>Moins de 2.5 buts : {analysis.odds.totalGoalsUnder2_5}</li>
      </ul>

      <h4>Forme récente</h4>
      <p>Équipe à domicile : {analysis.recentForm.homeTeam}</p>
      <p>Équipe à l'extérieur : {analysis.recentForm.awayTeam}</p>

      <h4>Historique des confrontations directes</h4>
      <ul>
        <li>Victoires de l'équipe à domicile : {analysis.h2h.homeWins}</li>
        <li>Victoires de l'équipe à l'extérieur : {analysis.h2h.awayWins}</li>
        <li>Matchs nuls : {analysis.h2h.draws}</li>
      </ul>

      {analysis.injuries.homeTeam.length > 0 && (
        <>
          <h4>Blessures</h4>
          <p>Équipe à domicile : {analysis.injuries.homeTeam.join(', ')}</p>
        </>
      )}
      
    </div>
  );
};

export default AnalysisDetails;