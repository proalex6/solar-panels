const highlights = [
  {
    stat: '10+ Years',
    title: 'Industry Experience',
    desc: 'Over a decade of hands-on solar engineering, inverter sizing, and reliable energy installations across Nigeria.',
    badge: 'Established Track Record',
  },
  {
    stat: '3,000+',
    title: 'Systems Installed',
    desc: 'From residential homes and medical clinics to commercial estates, powering thousands of sites with dependable solar setups.',
    badge: 'Homes & Businesses',
  },
  {
    stat: '100%',
    title: 'Certified Technicians',
    desc: 'Every system is installed and maintained by our own certified in-house technical team — no outsourcing or handoffs to strangers.',
    badge: 'Nationwide Support',
  },
];

function Testimonials() {
  return (
    <section className="sec sec-cream" id="testimonials">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">Proven Experience</div>
            <h2>10+ years of reliable solar engineering.</h2>
          </div>
          <p className="desc">
            Decade of hands-on expertise, certified installations, and dependable nationwide support to keep your power running 24/7.
          </p>
        </div>

        <div className="testi-grid">
          {highlights.map((item) => (
            <div className="testi-card reveal" key={item.title}>
              <div className="exp-stat">{item.stat}</div>
              <h3 className="exp-title">{item.title}</h3>
              <p className="exp-desc">{item.desc}</p>
              <div className="exp-badge">
                <span>{item.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
