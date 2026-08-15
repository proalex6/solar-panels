const reviews = [
  {
    stars: '★★★★★',
    quote: '"Our clinic used to shut equipment down every outage. The MPPT setup they installed has run for eight months without one complaint from staff."',
    initials: 'AF',
    name: 'Adaeze F.',
    role: 'Clinic owner, Lagos',
  },
  {
    stars: '★★★★★',
    quote: '"They came, measured our actual usage, and talked us out of an oversized system we almost bought elsewhere. Installation took a day and a half."',
    initials: 'TO',
    name: 'Tunde O.',
    role: 'Homeowner',
  },
  {
    stars: '★★★★★',
    quote: '"The automatic gate and street lights were a small job for them but they treated it like a big one. Maintenance visit came exactly when scheduled."',
    initials: 'CE',
    name: 'Chioma E.',
    role: 'Estate manager',
  },
];

function Testimonials() {
  return (
    <section className="sec sec-cream" id="testimonials">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">Customer reviews</div>
            <h2>What people say after the lights stay on.</h2>
          </div>
          <p className="desc">A few notes from homeowners and business owners we've installed for.</p>
        </div>

        <div className="testi-grid">
          {reviews.map((review) => (
            <div className="testi-card reveal" key={review.name}>
              <div className="stars">{review.stars}</div>
              <p className="quote">{review.quote}</p>
              <div className="testi-who">
                <div className="avatar">{review.initials}</div>
                <div>
                  <b>{review.name}</b>
                  <span>{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
