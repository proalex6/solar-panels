import { useState } from 'react';

const initialFormValues = {
  name: '',
  phone: '',
  location: '',
  interest: 'Full solar power system',
  message: '',
};

function QuoteForm() {
  const [formValues, setFormValues] = useState(initialFormValues);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        throw new Error(payload.message || 'Unable to send your quote request right now.');
      }

      setIsSubmitted(true);
    } catch (submitError) {
      setError(submitError.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="sec quote-section" id="quote">
      <div className="wrap quote-grid">
        <div className="reveal">
          <div className="eyebrow eyebrow-light">Get started</div>
          <h2>Tell us what you're trying to power.</h2>
          <p className="lede">Send a few details and a technician will call to book a free site inspection — usually within the same week.</p>
          <ul className="quote-list">
            <li>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              No obligation site inspection
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Written quote sized to your load
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Installation by our own technicians
            </li>
          </ul>
        </div>

        <form className="quote-form reveal" onSubmit={handleSubmit}>
          {!isSubmitted ? (
            <div id="formFields">
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input type="text" id="name" name="name" value={formValues.name} onChange={handleChange} required placeholder="Your name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input type="tel" id="phone" name="phone" value={formValues.phone} onChange={handleChange} required placeholder="080..." />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="location">Location / city</label>
                  <input type="text" id="location" name="location" value={formValues.location} onChange={handleChange} placeholder="e.g. Lagos" />
                </div>
                <div className="field">
                  <label htmlFor="interest">I'm interested in</label>
                  <select id="interest" name="interest" value={formValues.interest} onChange={handleChange}>
                    <option>Full solar power system</option>
                    <option>Solar panels</option>
                    <option>Inverter &amp; battery</option>
                    <option>Solar street / garden lights</option>
                    <option>Automatic gate opener</option>
                    <option>Solar water pump</option>
                    <option>Maintenance for existing system</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="message">Tell us about your power needs</label>
                <textarea id="message" name="message" value={formValues.message} onChange={handleChange} placeholder="e.g. 3-bedroom bungalow, fridge + AC + 2 TVs, current provider disconnected daily" />
              </div>

              {error ? <p className="form-error">{error}</p> : null}

              <button type="submit" className="btn btn-ember btn-block" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Request my free quote'}
              </button>
              <p className="form-note">Prefer to talk now? Call 08094285907 or WhatsApp us directly.</p>
            </div>
          ) : (
            <div className="form-success" style={{ display: 'block' }}>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="m8 12 3 3 5-6" />
              </svg>
              <h4>Request received</h4>
              <p>A technician will call you shortly to book your free site inspection. For a faster reply, message us on WhatsApp.</p>
              <a href="https://wa.me/2348094285907" target="_blank" rel="noopener" className="btn btn-sun" style={{ marginTop: '18px' }}>
                Message on WhatsApp
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default QuoteForm;
