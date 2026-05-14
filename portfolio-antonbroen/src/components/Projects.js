import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from '../contexts/LanguageContext';
import './Projects.css';

function Projects() {
  const [fadeIn, setFadeIn] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(localStorage.getItem("theme") || "default");
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFadeIn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleThemeChange = () => {
      const newTheme = localStorage.getItem("theme") || "default";
      if (newTheme !== currentTheme) {
        setFadeIn(false);
        setTimeout(() => {
          setCurrentTheme(newTheme);
          setFadeIn(true);
        }, 300);
      }
    };

    window.addEventListener("storage", handleThemeChange);
    window.addEventListener("themeChange", handleThemeChange);

    return () => {
      window.removeEventListener("storage", handleThemeChange);
      window.removeEventListener("themeChange", handleThemeChange);
    };
  }, [currentTheme]);

  const handleViewAllProjects = () => {
    navigate('/projects');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  // Special handler for project2 (research paper) - needs to switch to cases tab
  const handleProject2Click = (e) => {
    e.preventDefault();
    navigate('/projects');
    setTimeout(() => {
      // Set the tab to "cases" and then scroll to project2
      window.dispatchEvent(new CustomEvent('switchToTab', { detail: { tab: 'cases', scrollTo: 'project2' } }));
    }, 100);
  };

  return (
    <section ref={sectionRef} className={`projects ${fadeIn ? "bg-fade-in" : ""}`} id="projects">
      <h2>{t('projects.title')}</h2>
      <p>{t('projects.subtitle')}</p>
      <div className="project-list">
        <div className="project-card">
          <Link to="/projects#project1" className="project-link">
            <img src="/ecu1.webp" alt="Project One Thumbnail" className="project-thumb" />
            <span className="project-thumb-overlay"></span>
            <div className="project-title">{t('projects.projectTitles.ecu')}</div>
          </Link>
        </div>
        <div className="project-card">
          <Link to="/projects#project2" className="project-link" onClick={handleProject2Click}>
            <img src="/paper2TN.webp" alt="Project Two Thumbnail" className="project-thumb" />
            <span className="project-thumb-overlay"></span>
            <div className="project-title">{t('projects.projectTitles.research')}</div>
          </Link>
        </div>
        <div className="project-card">
          <Link to="/projects#project3" className="project-link">
            <img src="/skrivert1.webp" alt="Project Three Thumbnail" className="project-thumb" />
            <span className="project-thumb-overlay"></span>
            <div className="project-title">{t('projects.projectTitles.skrivert')}</div>
          </Link>
        </div>
        <div className="project-card">
          <Link to="/projects#project5" className="project-link">
            <img src="/farkle1.webp" alt="Project Five Thumbnail" className="project-thumb" />
            <span className="project-thumb-overlay"></span>
            <div className="project-title">{t('projects.projectTitles.farkle')}</div>
          </Link>
        </div>
      </div>
      <div>
        <button onClick={handleViewAllProjects} className="view-all-projects-btn">
          {t('projects.viewAll')}
        </button>
      </div>
    </section>
  );
}

export default Projects;