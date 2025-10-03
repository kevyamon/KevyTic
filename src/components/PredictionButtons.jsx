import React from 'react';

const PredictionButtons = ({ onPredict }) => {
  return (
    <>
      <button onClick={() => onPredict('goals')}>Buts</button>
      <button onClick={() => onPredict('corners')}>Corners</button>
    </>
  );
};

export default PredictionButtons;