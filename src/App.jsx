import React, { useState, useEffect, useRef } from 'react';
import Landing from './components/Landing';
import Lights from './components/Lights';
import Gallery from './components/Gallery';
import Letter from './components/Letter';
import Celebration from './components/Celebration';
import SpecialWish from './components/SpecialWish';
import './styles/App.css';
import { FaMusic, FaVolumeMute } from 'react-icons/fa';

import MagicCursor from './components/MagicCursor';

function App() {
  const [data, setData] = useState(null);
  const [memories, setMemories] = useState([]);
  const [wishes, setWishes] = useState([]);
  const [stage, setStage] = useState('landing'); // landing, lights, content
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    Promise.all([
      fetch('/data/config.json').then(res => res.json()),
      fetch('/data/memories.json').then(res => res.json()),
      fetch('/data/wishes.json').then(res => res.json())
    ]).then(([configData, memoriesData, wishesData]) => {
      setData(configData);
      setMemories(memoriesData);
      setWishes(wishesData);

      // Apply Theme
      const root = document.documentElement;
      if (configData.theme) {
        root.style.setProperty('--primary', configData.theme.primary);
        root.style.setProperty('--primary-dark', configData.theme.primary); // Simplified for speed
        root.style.setProperty('--secondary', configData.theme.secondary);
        root.style.setProperty('--accent', configData.theme.accent);
        root.style.setProperty('--bg-color', configData.theme.background);
        root.style.setProperty('--text-main', configData.theme.text);
      }
    }).catch(err => console.error("Error loading data", err));
  }, []);

  const handleStart = () => {
    setStage('lights');
    // Try auto-play if allowed, but usually needs interaction
  };

  const handleLightsOn = () => {
    console.log("Switching to CONTENT stage");
    setStage('content');
    setTimeout(() => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        ScrollTrigger.refresh();
      });
    }, 100);

    if (audioRef.current && !isPlaying) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(e => console.log("Audio play failed", e));
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  if (!data) return <div className="full-screen flex-center">Loading Experience...</div>;

  return (
    <div className="App relative">
      <MagicCursor />
      <audio ref={audioRef} loop src={data.audioUrl} />

      {/* Floating Music Control */}
      <div className="audio-btn-wrapper">
        <button
          onClick={toggleMusic}
          className="audio-btn"
          aria-label="Toggle Music"
        >
          {isPlaying ? <FaMusic /> : <FaVolumeMute />}
        </button>
      </div>

      {stage === 'landing' && (
        <Landing onStart={handleStart} data={data} />
      )}

      {stage === 'lights' && (
        <Lights onLightsOn={handleLightsOn} />
      )}

      {stage === 'content' && (
        <div className="content-wrapper">
          <div style={{ animation: 'fadeIn 2s ease' }}>
            <header className="text-center" style={{ padding: '4rem 1rem', background: `linear-gradient(to bottom, ${data.theme?.secondary || '#fff0f5'}, transparent)` }}>
              <h1 className="title-script" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Happy Birthday {data.recipientName}</h1>
              <p className="text-lg" style={{ color: 'var(--text-main)' }}>Swipe down to see your surprises</p>
            </header>

            <Gallery memories={memories} />
            <Celebration />
            <SpecialWish />
            <Letter data={data} />

            <footer className="text-center" style={{ padding: '3rem', color: '#aaa', fontSize: '0.9rem' }}>
              Made with all my love ❤️
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
