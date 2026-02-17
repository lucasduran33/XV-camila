import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import './Rsvp.css';

const PHONE = '543856186025';

export default function Rsvp() {
  const [name, setName] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleConfirm = () => {
    if (!showInput) {
      setShowInput(true);
      return;
    }

    if (!name.trim()) return;

    const message = encodeURIComponent(
      `¡Soy ${name.trim()}, te confirmo asistencia para el 28 en tu cumple!`
    );
    window.open(`https://wa.me/${PHONE}?text=${message}`, '_blank');
  };

  return (
    <section className="rsvp">
      <div className="rsvp-icon-circle">
        <CheckCircle size={24} />
      </div>
      <h3 className="rsvp-title">Confirmar Asistencia</h3>
      <p className="rsvp-deadline">ANTES DEL 12 DE MARZO 2026</p>

      {showInput && (
        <input
          className="rsvp-input"
          type="text"
          placeholder="Tu nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleConfirm()}
          autoFocus
        />
      )}

      <button className="rsvp-button" onClick={handleConfirm}>
        CONFIRMAR
      </button>
    </section>
  );
}
