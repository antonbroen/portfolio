import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from '../contexts/LanguageContext';
import "./ProjectsPage.css";

function ProjectsPage() {
  const location = useLocation();
  const [fadeInBg, setFadeInBg] = useState(false);
  const [showList, setShowList] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(() => localStorage.getItem("theme") || "default");
  const { t, language } = useLanguage();

  const projectLinks = [
    { id: "project1", title: t('projects.projectTitles.ecu') },
    { id: "project2", title: t('projects.projectTitles.research') },
    { id: "project3", title: t('projects.projectTitles.skrivert') },
    { id: "project4", title: t('projects.projectTitles.cinesphere') },
    { id: "project5", title: "Farkle Dice Game (Android App)" },
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [modalImg, setModalImg] = useState("");
  const [modalActive, setModalActive] = useState(false);
  const [activeTab, setActiveTab] = useState("projects"); // "projects" or "cases"
  
  useEffect(() => {
    const handleThemeChange = () => {
      const newTheme = localStorage.getItem("theme") || "default";
      if (newTheme !== currentTheme) {
        const bgElement = document.querySelector('.projects-bg');
        if (bgElement) {
          bgElement.classList.add('theme-transitioning');
          setTimeout(() => {
            bgElement.classList.remove('theme-transitioning');
          }, 600);
        }
        setCurrentTheme(newTheme);
      }
    };

    window.addEventListener("storage", handleThemeChange);
    window.addEventListener("themeChange", handleThemeChange);

    return () => {
      window.removeEventListener("storage", handleThemeChange);
      window.removeEventListener("themeChange", handleThemeChange);
    };
  }, [currentTheme]);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const timer = setTimeout(() => {
      setFadeInBg(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const openModal = (imgSrc) => {
    setModalImg(imgSrc);
    setModalOpen(true);
    setTimeout(() => setModalActive(true), 10);
  };

  const closeModal = () => {
    setModalActive(false);
    setTimeout(() => {
      setModalOpen(false);
      setModalImg("");
    }, 350);
  };

  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: "smooth" 
    });
  };

  const scrollToProject = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setShowList(false);
    }
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  // Replace the existing parallax scroll effect useEffect with this improved version:
  useEffect(() => {
    const handleScroll = () => {
      // Only apply parallax on desktop (screen width > 768px)
      if (window.innerWidth > 768) {
        const bgElement = document.querySelector('.parallax-bg');
        if (bgElement) {
          const scrolled = window.pageYOffset;
          const parallax = scrolled * -0.2; // Adjust speed as needed
          bgElement.style.transform = `translateY(${parallax}px)`;
        }
      }
    };
    
    // Use requestAnimationFrame for smoother animation
    let ticking = false;
    const optimizedHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener("scroll", optimizedHandleScroll, { passive: true });
    return () => window.removeEventListener("scroll", optimizedHandleScroll);
  }, []);

  // Add this useEffect after the existing ones in ProjectsPage.js
  useEffect(() => {
    const handleTabSwitch = (event) => {
      const { tab, scrollTo } = event.detail;
      setActiveTab(tab);
      
      // Wait for the tab to switch, then scroll to the element
      setTimeout(() => {
        if (scrollTo) {
          const element = document.getElementById(scrollTo);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }, 100);
    };

    window.addEventListener('switchToTab', handleTabSwitch);
    
    return () => {
      window.removeEventListener('switchToTab', handleTabSwitch);
    };
  }, []);

  const filteredProjectLinks =
    activeTab === "projects"
      ? projectLinks.filter(
          (proj) =>
            proj.id === "project1" ||
            proj.id === "project3" ||
            proj.id === "project4" ||
            proj.id === "project5"
        )
      : projectLinks.filter((proj) => proj.id === "project2");

  return (
    <div className={`projects-bg ${fadeInBg ? 'bg-fade-in' : ''}`} id='projects-top'>
      <div className="parallax-bg"></div>

      <div className="fixed-buttons">
        <button className="fixed-btn" onClick={scrollToTop} title={t('projects.backToTop')}>
          <img src="/up_icon.webp" alt="Up" loading="lazy"/>
        </button>
        <button
          className="fixed-btn"
          style={{ bottom: "70px" }}
          onClick={() => setShowList((v) => !v)}
          title="Show Project List"
        >
          <img src="/list_icon.webp" alt="List" loading="lazy"/>
        </button>
        {showList && (
          <div className="project-list-popup">
            <ul>
              {filteredProjectLinks.map((proj) => (
                <li key={proj.id}>
                  <button onClick={() => scrollToProject(proj.id)}>
                    {proj.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="projects-container">
        <div className="projects-tabs-alt">
          <h1
            className={activeTab === "projects" ? "active" : ""}
            onClick={() => setActiveTab("projects")}
            tabIndex={0}
            role="button"
            aria-pressed={activeTab === "projects"}
          >
            {t('projects.myProjects')}
          </h1>
          <h1
            className={activeTab === "cases" ? "active" : ""}
            onClick={() => setActiveTab("cases")}
            tabIndex={0}
            role="button"
            aria-pressed={activeTab === "cases"}
          >
            {t('projects.casesResearch')}
          </h1>
          <div
            className="tab-underline"
            style={{
              left: activeTab === "projects" ? 0 : "50%",
              width: "50%",
              transition: "left 0.4s cubic-bezier(.4,0,.2,1)"
            }}
          />
        </div>
        {activeTab === "projects" && (
          <>
            {/* Project 1 */}
            <article id="project1" className="project-article">
              <header>
                <h2>{t('projects.projectTitles.ecu')}</h2>
              </header>
              <div className="project-subheader">
                <p>
                  <strong>{t('projects.details.type')}:</strong> {t('projects.details.teamProject')}<br />
                  <strong>{t('projects.details.role')}:</strong> {t('projects.roles.leadDesigner')}<br />
                  <strong>{t('projects.details.tools')}:</strong> {t('projects.tools.figmaReactNative')}<br />
                  <strong>{t('projects.details.duration')}:</strong> {t('projects.durations.eightWeeks')}<br />
                  ({t('projects.dates.marMay2025')})
                </p>
              </div>
              <img
                src="/ecu3.webp"
                alt="Movie Database Screenshot"
                className="project-image wide"
                style={{ marginBottom: "16px" }}
                loading="lazy"
              />
              <section>
                <h3>{t('projects.sections.overview')}</h3>
                <p>{t('projects.ecu.overview')}</p>
              </section>
              <section>
                <p>{t('projects.ecu.research')}</p>
                <h3>{t('projects.sections.goals')}</h3>
                <img
                  src="/ecu2.webp"
                  alt="Wireframes and design thinking for the app"
                  className="project-image square float-left"
                  style={{ marginRight: "24px" }}
                  loading="lazy"
                />
                <p>{t('projects.ecu.goals')}</p>
                
              </section>
              <section>
                <p>
                  <ul>
                    <li>{t('projects.ecu.responsibilities.design')}</li>
                    <li>{t('projects.ecu.responsibilities.development')}</li>
                    <li>{t('projects.ecu.responsibilities.collaboration')}</li>
                    <li>{t('projects.ecu.responsibilities.accessibility')}</li>
                  </ul>
                </p>
              </section>
              <section>
                <div className="project-image-wrapper">
                  <img
                    src="/ecu1.webp"
                    alt="App wireframe and job listings"
                    className="project-image wide clickable"
                    onClick={() => openModal("/ecu1.webp")}
                    style={{ cursor: "pointer" }}
                    loading="lazy"
                  />
                  <span className="expand-icon" aria-label="Expand image"></span>
                </div>
                <h3>{t('projects.sections.keyFeatures')}</h3>
                <p>
                  {t('projects.ecu.featuresIntro')}:
                  <ul>
                    <li>{t('projects.ecu.features.jobListings')}</li>
                    <li>{t('projects.ecu.features.community')}</li>
                    <li>{t('projects.ecu.features.profiles')}</li>
                    <li>{t('projects.ecu.features.authentication')}</li>
                  </ul>
                </p>
                
              </section>
              <section>
                <h3>{t('projects.sections.techStack')}</h3>
                <ul>
                  <li>{t('projects.ecu.tech.figma')}</li>
                  <li>{t('projects.ecu.tech.figjam')}</li>
                  <li>{t('projects.ecu.tech.reactNative')}</li>
                  <li>{t('projects.ecu.tech.supabase')}</li>
                  <li>{t('projects.ecu.tech.materialUI')}</li>
                </ul>
              </section>
              <section>
                <h3>{t('projects.sections.impact')}</h3>
                <p>{t('projects.ecu.impact')}</p>
                <h3>{t('projects.sections.reflection')}</h3>
                <p>{t('projects.ecu.reflection')}</p>
                <p>
                  <strong>{t('projects.sections.keyAchievements')}:</strong>
                  <ul>
                    <li>{t('projects.ecu.achievements.prototype')}</li>
                    <li>{t('projects.ecu.achievements.userTesting')}</li>
                    <li>{t('projects.ecu.achievements.collaboration')}</li>
                  </ul>
                </p>
              </section>
            </article>

            {/* Project 3 */}
            <article id="project3" className="project-article">
              <header>
                <h2>{t('projects.projectTitles.skrivert')}</h2>
              </header>
              <div className="project-subheader">
                <p>
                  <strong>{t('projects.details.type')}:</strong> {t('projects.details.teamProject')}<br />
                  <strong>{t('projects.details.role')}:</strong> {t('projects.roles.uxResearcher')}<br />
                  <strong>{t('projects.details.tools')}:</strong> {t('projects.tools.figmaResearch')}<br />
                  <strong>{t('projects.details.duration')}:</strong> {t('projects.durations.eighteenWeeks')}<br />
                  ({t('projects.dates.janMay2024')})
                </p>
              </div>
              <section>
                <img src={language === 'sv' ? "/skrivert5.webp" : "/skrivert5eng.webp"} alt="Skrivert Title Card" className="project-image wide" loading="lazy"/>
                <h3>{t('projects.sections.overview')}</h3>
                <p>{t('projects.skrivert.overview')}</p>
                <h3>{t('projects.sections.goals')}</h3>
                <p>{t('projects.skrivert.goals')}</p>
              </section>
              <section>
                <p>{t('projects.skrivert.process')}</p>
                <div className="project-image-wrapper float-right">
                  <img
                    src="/skrivert1.webp"
                    alt="App wireframe"
                    className="project-image square clickable"
                    onClick={() => openModal("/skrivert1.webp")}
                    style={{ cursor: "pointer" }}
                    loading="lazy"
                  />
                  <span className="expand-icon" aria-label="Expand image"></span>
                </div>
                <p>
                  {t('projects.skrivert.responsibilitiesIntro')}:
                  <ul>
                    <li>{t('projects.skrivert.responsibilities.research')}</li>
                    <li>{t('projects.skrivert.responsibilities.prototyping')}</li>
                    <li>{t('projects.skrivert.responsibilities.interviews')}</li>
                    <li>{t('projects.skrivert.responsibilities.collaboration')}</li>
                  </ul>
                </p>
              </section>
              
              <section>
                <h3>{t('projects.sections.designProcess')}</h3>
                <p>{t('projects.skrivert.designProcess')}</p>
                <img
                  src="/skrivert7.webp"
                  alt="Wireframes and design thinking for the app"
                  className="project-image square float-left"
                  style={{ marginRight: "24px" }}
                  loading="lazy"
                />
                <p>{t('projects.skrivert.outcome')}</p>
                <p>{t('projects.skrivert.insights')}</p>
                <p>{t('projects.skrivert.methodology')}</p>
              </section>
              <section>
                <h3>{t('projects.sections.deliverables')}</h3>
                <ul>
                  <li>{t('projects.skrivert.deliverables.prototype')}</li>
                  <li>{t('projects.skrivert.deliverables.testing')}</li>
                  <li>{t('projects.skrivert.deliverables.research')}</li>
                  <li>{t('projects.skrivert.deliverables.brochure')}</li>
                </ul>
                <div className="project-image-wrapper">
                  <img
                    src={language === 'sv' ? "/skrivert4.webp" : "/skrivert4eng.webp"}
                    alt="skrivert preview promotion"
                    className="project-image wide clickable"
                    onClick={() => openModal(language === 'sv' ? "/skrivert4.webp" : "/skrivert4eng.webp")}
                    style={{ cursor: "pointer" }}
                    loading="lazy"
                  />
                  <span className="expand-icon" aria-label="Expand image"></span>
                </div>
              </section>

              <section>
                <h3>{t('projects.sections.reflection')}</h3>
                <p>{t('projects.skrivert.reflection')}</p>
              </section>
            </article>

            {/* Project 4 */}
            <article id="project4" className="project-article">
              <header>
                <h2>{t('projects.projectTitles.cinesphere')}</h2>
              </header>
              <div className="project-subheader">
                <p>
                  <strong>{t('projects.details.type')}:</strong> {t('projects.details.individualProject')}<br />
                  <strong>{t('projects.details.role')}:</strong> {t('projects.roles.fullstackDev')}<br />
                  <strong>{t('projects.details.tools')}:</strong> {t('projects.tools.fullstackTools')}<br />
                  <strong>{t('projects.details.duration')}:</strong> {t('projects.durations.fourWeeks')}<br />
                  ({t('projects.dates.may2024')})
                </p>
              </div>
              <img
                src="/cinesphereTN.webp"
                alt="Movie Database Screenshot"
                className="project-image wide"
                style={{ marginBottom: "16px" }}
                loading="lazy"
              />
              
              <section>
                <h3>{t('projects.sections.overview')}</h3>
                <p>{t('projects.cinesphere.overview')}</p>
              </section>
              <section>
                <h3>{t('projects.sections.keyFeatures')}</h3>
                <ul>
                  <li>{t('projects.cinesphere.features.database')}</li>
                  <li>{t('projects.cinesphere.features.matching')}</li>
                  <li>{t('projects.cinesphere.features.api')}</li>
                  <li>{t('projects.cinesphere.features.authentication')}</li>
                  <li>{t('projects.cinesphere.features.responsive')}</li>
                </ul>
              </section>
              <section>
                <h3>{t('projects.sections.reflection')}</h3>
                <p>{t('projects.cinesphere.reflection')}</p>
              </section>
            </article>

            {/* Project 5 */}
            <article id="project5" className="project-article">
              <header>
                <h2>{t('projects.projectTitles.farkle')}</h2>
              </header>
              
              <div className="project-subheader">
                <p>
                  <strong>{t('projects.details.type')}:</strong> {t('projects.details.individualProject')}<br />
                  <strong>{t('projects.details.role')}:</strong> {t('projects.roles.mobileAppDev')}<br />
                  <strong>{t('projects.details.tools')}:</strong> {t('projects.tools.androidStudio')}<br />
                  <strong>{t('projects.details.duration')}:</strong> {t('projects.durations.fourWeeks')}<br />
                  ({t('projects.dates.aug2025')})
                </p>
              </div>
              <img
                src="/farkle1.webp"
                alt="Farkle Dice Game Screenshot"
                className="project-image wide"
                style={{ marginBottom: "16px" }}
                loading="lazy"
              />
              <section>
                <h3>{t('projects.sections.overview')}</h3>
                <p>{t('projects.farkle.overview')}</p>
              </section>
              <section>
                <h3>{t('projects.sections.goals')}</h3>
                <ul>
                  <li>{t('projects.farkle.goals.gameLoop')}</li>
                  <li>{t('projects.farkle.goals.interface')}</li>
                  <li>{t('projects.farkle.goals.ux')}</li>
                  <li>{t('projects.farkle.goals.features')}</li>
                  <li>{t('projects.farkle.goals.persistence')}</li>
                </ul>
              </section>
              <section>
                <h3>{t('projects.sections.keyFeatures')}</h3>
                <ul>
                  <li>{t('projects.farkle.features.startScreen')}</li>
                  <li>{t('projects.farkle.features.gameplay')}</li>
                  <li>{t('projects.farkle.features.avatars')}</li>
                  <li>{t('projects.farkle.features.feedback')}</li>
                  <li>{t('projects.farkle.features.persistence')}</li>
                </ul>
              </section>
              <section>
                <h3>{t('projects.farkle.processTitle')}</h3>
                <ul>
                  <li>
                    <strong>{t('projects.farkle.process.research')}:</strong> {t('projects.farkle.process.researchDesc')}
                  </li>
                  <li>
                    <strong>{t('projects.farkle.process.wireframing')}:</strong> {t('projects.farkle.process.wireframingDesc')}
                  </li>
                  <li>
                    <strong>{t('projects.farkle.process.prototyping')}:</strong> {t('projects.farkle.process.prototypingDesc')}
                  </li>
                  <li>
                    <strong>{t('projects.farkle.process.testing')}:</strong> {t('projects.farkle.process.testingDesc')}
                  </li>
                </ul>
              </section>
              <section>
                <h3>{t('projects.farkle.uxTitle')}</h3>
                <ul>
                  <li>{t('projects.farkle.ux.material')}</li>
                  <li>{t('projects.farkle.ux.smallScreens')}</li>
                  <li>{t('projects.farkle.ux.accessibility')}</li>
                </ul>
              </section>
              <section>
                <h3>{t('projects.sections.reflection')}</h3>
                <p>{t('projects.farkle.reflection')}</p>
              </section>
            </article>
          </>
        )}
        {activeTab === "cases" && (
          <>
            {/* Project 2 */}
            <article id="project2" className="project-article">
              <header>
                <h2>{t('projects.projectTitles.research')}</h2>
              </header>
              <div className="project-subheader">
                <p>
                  <strong>{t('projects.details.type')}:</strong> {t('projects.projectTypes.research')}<br />
                  <strong>{t('projects.details.role')}:</strong> {t('projects.roles.leadResearcher')}<br />
                  <strong>{t('projects.details.tools')}:</strong> {t('projects.tools.latex')}<br />
                  <strong>{t('projects.details.duration')}:</strong> {t('projects.durations.sixMonths')}<br />
                  ({t('projects.dates.augJan2025')})
                </p>
              </div>
              <img
                src="/paper2TN.webp"
                alt="Research Paper Screenshot"
                className="project-image wide"
                style={{ marginBottom: "16px" }}
                loading="lazy"
              />
              
              <section>
                <h3>{t('projects.sections.overview')}</h3>
                <p>{t('projects.research.overview')}</p>
                <p>{t('projects.research.approach')}</p>
              </section>

              <section>
                <h3>{t('projects.research.methodologyTitle')}</h3>
                <p>
                  <strong>{t('projects.research.mixedMethod')}:</strong>
                  <ul>
                    <li>{t('projects.research.methodology.surveys')}</li>
                    <li>{t('projects.research.methodology.interviews')}</li>
                    <li>{t('projects.research.methodology.quantitative')}</li>
                    <li>{t('projects.research.methodology.thematic')}</li>
                  </ul>
                </p>
              </section>

              <section>
                <h3>{t('projects.research.abstractTitle')}</h3>
                <p>{t('projects.research.abstract.part1')}</p>
                <p>{t('projects.research.abstract.part2')}</p>
                <p>{t('projects.research.abstract.part3')}</p>
              </section>

              <section>
                <h3>{t('projects.sections.impact')}</h3>
                <p>{t('projects.research.impact')}</p>
              </section>
              
              <section>
                <h3>{t('projects.research.keywordsTitle')}</h3>
                <p>{t('projects.research.keywords')}</p>
              </section>
              
              <section>
                <h3>{t('projects.research.readPaperTitle')}</h3>
                <a 
                  href="/Evaluating_the_Perceived_Value_of_Virtual_Rewards__User_Motivations_and_Trade_Offs_Between_Time_Investment_and_Monetary_Expenditure-1.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="pdf-download-btn"
                >
                  <span className="pdf-icon">📄</span>
                  {t('projects.viewPdf')}
                </a>
              </section>
            </article>
          </>
        )}

      </div>
      {/* Modal Popup */}
      {modalOpen && (
        <div className={`img-modal${modalActive ? " active" : ""}`} aria-modal="true" onClick={closeModal}>
          <img
            src={modalImg}
            alt="Zoomed"
            className={`img-modal-content${modalActive ? " active" : ""}`}
            loading="lazy"
          />
        </div>
      )}
      <footer className="site-footer">
        {t('footer.copyright')}
      </footer>
    </div>
  );
}

export default ProjectsPage;