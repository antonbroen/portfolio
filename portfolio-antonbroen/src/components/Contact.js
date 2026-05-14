import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Contact.css';

function Contact() {
  const [message, setMessage] = useState('');
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  // Add form state management
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  
  const { t } = useLanguage();
  const maxChars = 500;
  const phoneNumber = '+46729757221';

  const handleMessageChange = (e) => {
    if (e.target.value.length <= maxChars) {
      setMessage(e.target.value);
      setFormData(prev => ({ ...prev, message: e.target.value }));
    }
  };

  // Add form input handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Add form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus('');
    
    try {
      const response = await fetch('https://formspree.io/f/xeorebry', { // Replace YOUR_FORM_ID
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });
      
      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setMessage(''); // Clear the message state too
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setFormStatus('error');
    }
    
    setIsSubmitting(false);
    
    // Clear status after 5 seconds
    setTimeout(() => {
      setFormStatus('');
    }, 5000);
  };

  const handlePhoneClick = (e) => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (!isMobile) {
      e.preventDefault();
      setShowPhonePopup(true);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(phoneNumber);
    setShowPhonePopup(false);
  };

  return (
    <section className="contact" id="contact">
      <h2>{t('contact.title')}</h2>
      <p>{t('contact.subtitle')}</p>
      <div className="contact-icons">
        <a href="mailto:antonbroen@gmail.com" className="contact-icon" aria-label="Email">
          <img src="/email.svg" alt="Email" />
        </a>
        <a href="https://www.linkedin.com/in/anton-broen" target="_blank" rel="noopener noreferrer" className="contact-icon" aria-label="LinkedIn">
          <img src="/linkedin.svg" alt="LinkedIn" />
        </a>
        <a href={`tel:${phoneNumber}`} className="contact-icon" aria-label="Phone" onClick={handlePhoneClick}>
          <img src="/phone.svg" alt="Phone" />
        </a>
      </div>
      
      {showPhonePopup && (
        <div className="phone-popup-overlay" onClick={() => setShowPhonePopup(false)}>
          <div className="phone-popup" onClick={(e) => e.stopPropagation()}>
            <h3>{t('contact.phoneNumber')}</h3>
            <p className="phone-display">{phoneNumber}</p>
            <div className="phone-popup-buttons">
              <button onClick={copyToClipboard} className="copy-btn">
                {t('contact.copyClipboard')}
              </button>
              <button onClick={() => setShowPhonePopup(false)} className="close-btn">
                {t('contact.close')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Updated form with submission handler */}
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          {t('contact.name')}
          <input 
            type="text" 
            name="name" 
            value={formData.name}
            onChange={handleInputChange}
            required 
            disabled={isSubmitting}
          />
        </label>
        <label>
          {t('contact.email')}
          <input 
            type="email" 
            name="email" 
            value={formData.email}
            onChange={handleInputChange}
            required 
            disabled={isSubmitting}
          />
        </label>
        <label>
          {t('contact.message')}
          <textarea 
            name="message" 
            rows="5" 
            value={message}
            onChange={handleMessageChange}
            placeholder={t('contact.messagePlaceholder')}
            required 
            disabled={isSubmitting}
          />
          <div className="char-count">
            {message.length}/{maxChars} {t('contact.characters')}
          </div>
        </label>
        
        {/* Status messages */}
        {formStatus === 'success' && (
          <div className="form-status success">
            {t('contact.successMessage')}
          </div>
        )}
        
        {formStatus === 'error' && (
          <div className="form-status error">
            {t('contact.errorMessage')}
          </div>
        )}
        
        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ 
            opacity: isSubmitting ? 0.6 : 1,
            cursor: isSubmitting ? 'not-allowed' : 'pointer'
          }}
        >
          {isSubmitting ? t('contact.sending') : t('contact.send')}
        </button>
      </form>
    </section>
  );
}

export default Contact;