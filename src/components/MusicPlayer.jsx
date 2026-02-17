import { useState, useRef, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';
import './MusicPlayer.css';

const LOOP_DELAY = 10000; // 10 segundos de pausa entre repeticiones

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const timeoutRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.4;

    const handleEnded = () => {
      setPlaying(false);
      timeoutRef.current = setTimeout(() => {
        audio.currentTime = 0;
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }, LOOP_DELAY);
    };

    audio.addEventListener('ended', handleEnded);

    audio.play().then(() => {
      setPlaying(true);
    }).catch(() => {
      setPlaying(false);
    });

    return () => {
      audio.removeEventListener('ended', handleEnded);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    } else {
      audio.play();
    }
    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} src="/I follow rivers.mp3" />
      <button className="music-btn" onClick={toggle} aria-label="Toggle music">
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </>
  );
}
