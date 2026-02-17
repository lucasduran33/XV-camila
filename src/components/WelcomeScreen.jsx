import { useState } from 'react';
import './WelcomeScreen.css';

export default function WelcomeScreen({ onEnter }) {
  const [exiting, setExiting] = useState(false);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(() => onEnter(), 800);
  };

  return (
    <div className={`welcome-overlay ${exiting ? 'exit' : ''}`}>
      <div className="welcome-content">
        <p className="welcome-subtitle fade-in delay-1">TE INVITO A</p>
        <h1 className="welcome-title fade-in delay-2">MIS XV</h1>
        <h2 className="welcome-name fade-in delay-3">Camila</h2>
        <p className="welcome-message fade-in delay-4">
          QUIERO QUE SEAS PARTE DE ESTE MOMENTO TAN IMPORTANTE PARA MI
        </p>
        <button className="welcome-button fade-in delay-5" onClick={handleEnter}>
          INGRESAR
        </button>
      </div>
    </div>
  );
}
