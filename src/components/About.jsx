function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap about-grid">
        <div className="reveal">
          <div className="about-badge">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M24 10c-6 4-10 9-10 16 0 5 3 8 5 8 1.5 0 2-1.5 2-3-1-1-2-3-2-6 0-5 3-9 5-9s5 4 5 9c0 3-1 5-2 6 0 1.5 0.5 3 2 3 2 0 5-3 5-8 0-7-4-12-10-16z" fill="#f5b300" />
            </svg>
          </div>
          <h2>Built by people who install what they sell.</h2>
          <p className="about-copy">Exulted Eagles started as a small installation crew and grew into a nationwide supplier because customers kept asking us to open a branch near them. We still send the same technicians back for maintenance — no handoff to a stranger.</p>
          <p className="about-copy">Today we stock everything from single panels to full commercial backup rooms, and we're on call after the invoice is paid, not just before it.</p>
          <div className="about-points">
            <div><b>10+ yrs</b><span>In sales &amp; installation</span></div>
            <div><b>Nationwide</b><span>Branch network</span></div>
            <div><b>3,000+</b><span>Systems installed</span></div>
            <div><b>24/7</b><span>Maintenance line</span></div>
          </div>
        </div>
        <div className="about-panel reveal">
          <div className="about-panel-inner">
            <span className="quote-mark">“</span>
            <p>We don't sell you the biggest system on the shelf — we size what you actually need, install it properly, and come back to check on it. That's the whole business model.</p>
            <div className="sig">— Exulted Eagles, Installation Team</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
