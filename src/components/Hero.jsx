function Hero() {
  return (
    <>
      <div id="top" />
      <section className="hero">
        <div className="sunburst" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <g stroke="#f5b300" strokeWidth="0.6" opacity="0.35">
              <circle cx="100" cy="100" r="90" fill="none" />
              <circle cx="100" cy="100" r="70" fill="none" />
              <circle cx="100" cy="100" r="50" fill="none" />
            </g>
            <g stroke="#d62828" strokeWidth="1" opacity="0.55">
              <line x1="100" y1="4" x2="100" y2="24" />
              <line x1="100" y1="176" x2="100" y2="196" />
              <line x1="4" y1="100" x2="24" y2="100" />
              <line x1="176" y1="100" x2="196" y2="100" />
              <line x1="34" y1="34" x2="48" y2="48" />
              <line x1="152" y1="152" x2="166" y2="166" />
              <line x1="34" y1="166" x2="48" y2="152" />
              <line x1="152" y1="48" x2="166" y2="34" />
            </g>
          </svg>
        </div>

        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow eyebrow-light">Sales · Installation · Maintenance</div>
            <h1>
              Power that doesn't <em>blink</em> when the grid does.
            </h1>
            <p className="lede">
              Exulted Eagles designs, installs and maintains solar power systems for homes and businesses — panels, inverters, batteries and backup you can depend on, built by a team that shows up after the sale too.
            </p>
            <div className="hero-cta">
              <a href="#quote" className="btn btn-sun">Get a Free Quote</a>
              <a href="https://wa.me/2348094285907" target="_blank" rel="noopener" className="btn btn-ghost-dark">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.85.5 3.58 1.36 5.07L2 22l5.2-1.44a9.87 9.87 0 0 0 4.84 1.28h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm0 17.9a8.2 8.2 0 0 1-4.15-1.14l-.3-.18-3.09.85.83-3.02-.19-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.5 3.66-8.16 8.17-8.16 4.5 0 8.16 3.66 8.16 8.16 0 4.5-3.66 8.16-8.17 8.16z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>
            <p className="hero-note">
              Nationwide branches · Same-week site inspection · <b>08094285907 / 08063887516</b>
            </p>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="num">10<sup>+</sup></div>
              <div className="label">Years installing solar systems</div>
            </div>
            <div className="stat">
              <div className="num">3,000<sup>+</sup></div>
              <div className="label">Homes &amp; businesses powered</div>
            </div>
            <div className="stat">
              <div className="num">24/7</div>
              <div className="label">Maintenance &amp; support line</div>
            </div>
            <div className="stat">
              <div className="num">100%</div>
              <div className="label">Nationwide branch coverage</div>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker-wrap" role="marquee" aria-hidden="true">
        <div className="ticker">
          <span>Panels &amp; Inverters</span>
          <span>Batteries &amp; Charge Controllers</span>
          <span>Automatic Gate Openers</span>
          <span>Solar Street &amp; Garden Lights</span>
          <span>Solar Water Pumps</span>
          <span>Available in all our branches nationwide</span>
          <span>Panels &amp; Inverters</span>
          <span>Batteries &amp; Charge Controllers</span>
          <span>Automatic Gate Openers</span>
          <span>Solar Street &amp; Garden Lights</span>
          <span>Solar Water Pumps</span>
          <span>Available in all our branches nationwide</span>
        </div>
      </div>
    </>
  );
}

export default Hero;
