function Services() {
  return (
    <section className="sec services" id="services">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow eyebrow-light">How we work</div>
            <h2 style={{ color: 'var(--cream)' }}>From site visit to switch-on, and every year after.</h2>
          </div>
          <p className="desc" style={{ color: 'rgba(255,246,228,0.6)' }}>One team handles the whole job — design, supply, installation and the maintenance visits that keep it running.</p>
        </div>

        <div className="service-flow reveal">
          <div className="service-step">
            <div className="step-index">01 — Consult</div>
            <h3>Load audit</h3>
            <p>We visit and calculate exactly what your home or business draws, so you don't over- or under-buy.</p>
          </div>
          <div className="service-step">
            <div className="step-index">02 — Design</div>
            <h3>System sizing</h3>
            <p>Panels, battery bank and inverter matched to your load, roof space and budget.</p>
          </div>
          <div className="service-step">
            <div className="step-index">03 — Install</div>
            <h3>Certified fitting</h3>
            <p>Our technicians mount, wire and commission the system, then walk you through it.</p>
          </div>
          <div className="service-step">
            <div className="step-index">04 — Maintain</div>
            <h3>Scheduled care</h3>
            <p>Routine servicing and a support line, so small issues never become a dark house.</p>
          </div>
        </div>

        <div className="service-cards">
          <div className="service-card reveal">
            <h4>Sales</h4>
            <p>Genuine, tested equipment from panels to gate motors — sold with honest sizing advice, not the biggest quote we can write.</p>
          </div>
          <div className="service-card reveal">
            <h4>Installation</h4>
            <p>Rooftop, ground-mount or wall-mount — wired to code, tested under real load before we call the job done.</p>
          </div>
          <div className="service-card reveal">
            <h4>Maintenance</h4>
            <p>Panel cleaning, battery health checks and inverter servicing on a schedule, plus callouts when something trips.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
