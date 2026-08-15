function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand" aria-label="Exulted Eagles home">
              <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <circle cx="24" cy="24" r="23" fill="#241d16" stroke="#f5b300" strokeWidth="1.5" />
                <path d="M24 10c-6 4-10 9-10 16 0 5 3 8 5 8 1.5 0 2-1.5 2-3-1-1-2-3-2-6 0-5 3-9 5-9s5 4 5 9c0 3-1 5-2 6 0 1.5 0.5 3 2 3 2 0 5-3 5-8 0-7-4-12-10-16z" fill="#f5b300" />
              </svg>
              <span className="brand-text">
                <b>EXULTED EAGLES</b>
                <span>Solar &amp; Power Systems</span>
              </span>
            </a>
            <p>Sales, installation and maintenance of solar power systems — available in all our branches nationwide.</p>
          </div>

          <div className="footer-col">
            <h5>Products</h5>
            <ul>
              <li><a href="#products">Solar panels</a></li>
              <li><a href="#products">Inverters &amp; batteries</a></li>
              <li><a href="#products">Charge controllers</a></li>
              <li><a href="#products">Street &amp; garden lights</a></li>
              <li><a href="#products">Gate openers &amp; pumps</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Company</h5>
            <ul>
              <li><a href="#about">About us</a></li>
              <li><a href="#gallery">Showroom &amp; gallery</a></li>
              <li><a href="#testimonials">Customer reviews</a></li>
              <li><a href="#quote">Get a quote</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Contact</h5>
            <ul>
              <li><a href="tel:+2348094285907">0809 428 5907</a></li>
              <li><a href="tel:+2348063887516">0806 388 7516</a></li>
              <li><a href="mailto:exultedeagles@yahoo.com">exultedeagles@yahoo.com</a></li>
              <li><a href="https://wa.me/2348094285907" target="_blank" rel="noopener">WhatsApp us</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Exulted Eagles. Available in all our branches nationwide.</span>
          <span className="social">
            <a href="#" aria-label="Instagram">@exulted_solarinverter</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
