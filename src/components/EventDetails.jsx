import { useState } from 'react';
import { Calendar, MapPin, Gift } from 'lucide-react';
import './EventDetails.css';

const MAPS_URL = 'https://maps.app.goo.gl/wRVSRFCo2o11nYVX8?g_st=ipc';

export default function EventDetails() {
  const [showMap, setShowMap] = useState(false);

  return (
    <section className="event-details">
      {/* Fecha */}
      <div className="event-section">
        <div className="event-icon-circle">
          <Calendar size={28} strokeWidth={1.2} />
        </div>
        <h3 className="event-question">¿Cuándo?</h3>
        <p className="event-main">28 DE MARZO 2026</p>
        <p className="event-secondary">| 22:00 HS |</p>
      </div>

      {/* Lugar */}
      <div className="event-section">
        <div className="event-icon-circle">
          <MapPin size={28} strokeWidth={1.2} />
        </div>
        <h3 className="event-question">¿Dónde?</h3>
        <p className="event-main">Hoona</p>
        <button
          className="event-link"
          onClick={() => setShowMap(!showMap)}
        >
          {showMap ? 'CERRAR MAPA' : 'CÓMO LLEGAR'}
        </button>
        {showMap && (
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Hona,+Golondrinas+y+Torcaza,+G4200+Santiago+del+Estero&zoom=15"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: '8px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Hoona"
            />
            <a
              className="map-open-link"
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              ABRIR EN GOOGLE MAPS
            </a>
          </div>
        )}
      </div>

      {/* Regalo */}
      <div className="event-section">
        <div className="event-icon-circle">
          <Gift size={28} strokeWidth={1.2} />
        </div>
        <h3 className="event-question">¿Tu regalo?</h3>
        <p className="event-phrase">
          El mejor regalo es tenerte ahí bailando conmigo,
          <br />
          pero si querés sumar a mis sueños...
        </p>
        <p className="event-data"><span>ALIAS:</span> camiladurann</p>
        <p className="event-data"><span>CBU:</span> 0000003100003369594887</p>
      </div>
    </section>
  );
}
