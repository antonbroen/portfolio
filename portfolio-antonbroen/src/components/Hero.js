import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Hero.css';

function Hero() {
  const [fadeIn, setFadeIn] = useState(false);
  const { t, language } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeIn(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const scrollToNextSection = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className={`hero ${fadeIn ? 'fade-in' : ''}`} id="home">
      <div className={`hero-content ${fadeIn ? 'fade-in-delayed' : ''}`}>
        <div className={`hero-image ${fadeIn ? 'fade-in-image' : ''}`}>
          <img 
            rel = "preload"
            src={language === 'sv' ? "/profileBW.webp" : "/profileBW.webp"} 
            alt="Anton Broen" 
          />
        </div>
        <div className={`hero-text ${fadeIn ? 'fade-in-text' : ''}`}>
          <h1>{t('hero.greeting')}</h1>
          <p>{t('hero.subtitle')}</p>
          <div className={`hero-arrow ${fadeIn ? 'fade-in-arrow' : ''}`}>
            <button onClick={scrollToNextSection} className="scroll-down-btn" aria-label="Scroll to next section">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;