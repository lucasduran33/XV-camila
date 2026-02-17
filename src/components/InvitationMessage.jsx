import { useState, useEffect } from 'react';
import './InvitationMessage.css';

const TARGET_DATE = new Date('2026-03-28T22:00:00');

function getTimeLeft() {
  const now = new Date();
  const diff = TARGET_DATE - now;

  if (diff <= 0) return { dias: 0, horas: 0, minutos: 0, segundos: 0 };

  return {
    dias: Math.floor(diff / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((diff / (1000 * 60)) % 60),
    segundos: Math.floor((diff / 1000) % 60),
  };
}

export default function InvitationMessage() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-countdown">
      <div className="hero-overlay" />
      <div className="hero-content">
        <h2 className="hero-subtitle">MIS <span className="hero-bold">XV</span></h2>
        <h1 className="hero-name">Camila</h1>

        <div className="countdown">
          <div className="countdown-item">
            <span className="countdown-number">{timeLeft.dias}</span>
            <span className="countdown-label">DIAS</span>
          </div>
          <span className="countdown-separator">:</span>
          <div className="countdown-item">
            <span className="countdown-number">{timeLeft.horas}</span>
            <span className="countdown-label">HORAS</span>
          </div>
          <span className="countdown-separator">:</span>
          <div className="countdown-item">
            <span className="countdown-number">{timeLeft.minutos}</span>
            <span className="countdown-label">MINUTOS</span>
          </div>
          <span className="countdown-separator">:</span>
          <div className="countdown-item">
            <span className="countdown-number">{timeLeft.segundos}</span>
            <span className="countdown-label">SEGUNDOS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
