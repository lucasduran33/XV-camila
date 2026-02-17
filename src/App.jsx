import { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import InvitationMessage from './components/InvitationMessage';
import EventDetails from './components/EventDetails';
import DressCode from './components/DressCode';
import Rsvp from './components/Rsvp';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';
import './App.css';

function App() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!entered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [entered]);

  if (!entered) {
    return <WelcomeScreen onEnter={() => setEntered(true)} />;
  }

  return (
    <div className="app-container">
      <MusicPlayer />
      <div className="reveal">
        <InvitationMessage />
      </div>
      <div className="reveal">
        <EventDetails />
      </div>
      <div className="reveal">
        <DressCode />
      </div>
      <div className="reveal">
        <Rsvp />
      </div>
      <div className="reveal">
        <Footer />
      </div>
    </div>
  );
}

export default App;
