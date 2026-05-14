import { Link as ScrollLink } from "react-scroll";
import { useState, useEffect } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import './Navbar.css';

function ThemeSwitcher() {
  const themes = ["default", "lavender", "azure"];
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "default");

  useEffect(() => {
    document.body.classList.remove(...themes.map(t => `theme-${t}`));
    document.body.classList.add(`theme-${theme}`);
    localStorage.setItem("theme", theme);
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent("themeChange", { detail: theme }));
  }, [theme]);

  const toggleTheme = () => {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  return (
    <button
      className="theme-switcher"
      onClick={toggleTheme}
      aria-label="Switch theme"
      title="Switch theme"
    />
  );
}

function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  const toggleLang = () => {
    const newLang = language === "en" ? "sv" : "en";
    changeLanguage(newLang);
  };

  const flagSrc = language === "en" ? "/flag_uk.svg" : "/flag_sweden.svg";
  const label = language === "en" ? "ENG" : "SV";

  return (
    <button
      className="lang-switcher"
      onClick={toggleLang}
      aria-label="Switch language"
      title="Switch language"
    >
      <img
        src={flagSrc}
        alt={language === "en" ? "English" : "Swedish"}
        className="lang-flag"
        style={{ width: "20px", height: "20px", marginRight: "6px", verticalAlign: "middle" }}
      />
      <span className="lang-label">{label}</span>
    </button>
  );
}

function Navbar() {
  const location = useLocation();
  const onProjectsPage = location.pathname === "/projects";
  const { t } = useLanguage();

  return (
    <nav className="navbar">
      <ul>
        {!onProjectsPage ? (
          <>
            <li>
              <ScrollLink to="hero" smooth={true} duration={500}>{t('nav.home')}</ScrollLink>
            </li>
            <li>
              <ScrollLink to="projects" smooth={true} duration={500}>{t('nav.projects')}</ScrollLink>
            </li>
            <li>
              <ScrollLink to="about" smooth={true} duration={500}>{t('nav.about')}</ScrollLink>
            </li>
            <li>
              <ScrollLink to="contact" smooth={true} duration={500}>{t('nav.contact')}</ScrollLink>
            </li>
            <LanguageSwitcher />
            <ThemeSwitcher />
            
          </>
        ) : (
          <>
            <li>
              <RouterLink to="/">{t('nav.backToHome')}</RouterLink>
            </li>
            <LanguageSwitcher />
            <ThemeSwitcher />
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;