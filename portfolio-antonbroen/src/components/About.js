import { useLanguage } from '../contexts/LanguageContext';
import './About.css';

function About() {
  const { t } = useLanguage();

  return (
    <section className="about" id="about">
      <h2>{t('about.title')}</h2>
      <div className="about-cards">
        <div className="about-card professional">
          <h3>{t('about.professional.title')}</h3>
          <p>{t('about.professional.description')}</p>

          <h4>{t('about.professional.currentStatus')}</h4>
          <p>{t('about.professional.statusDesc')}</p>

          <h4>{t('about.professional.education')}</h4>
          <ul>
            <li>
              <strong>{t('about.professional.university')}</strong>
            </li>
          </ul>

          <h4>{t('about.professional.skillset')}</h4>
          <ul>
            <li>{t('about.professional.skills.frontend')}</li>
            <li>{t('about.professional.skills.design')}</li>
            <li>{t('about.professional.skills.versionControl')}</li>
            <li>{t('about.professional.skills.uxMethods')}</li>
            <li>{t('about.professional.skills.methodologies')}</li>
          </ul>
        </div>

        <div className="about-card personal">
          <h3>{t('about.personal.title')}</h3>
          <p>{t('about.personal.description')}</p>

          <h4>{t('about.personal.drives')}</h4>
          <p>{t('about.personal.drivesDesc')}</p>

          <h4>{t('about.personal.beyond')}</h4>
          <p>{t('about.personal.beyondDesc')}</p>

          
        </div>
      </div>
    </section>
  );
}

export default About;