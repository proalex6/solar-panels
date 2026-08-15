const products = [
  {
    title: 'Solar Panels',
    description: 'High-efficiency mono panels built for steady output even on overcast days.',
    tag: 'Mono · Poly available',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="1" />
        <path d="M3 8h18M7 4v12M11 4v12M15 4v12M19 4v12" />
        <path d="M8 20h8" />
      </svg>
    ),
  },
  {
    title: 'Inverters',
    description: 'Pure sine-wave inverters that switch on load without a flicker or a hum.',
    tag: '1.5kVA – 20kVA',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 6h4M9 11l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Batteries',
    description: 'Deep-cycle and lithium storage — including our own Exulted battery line.',
    tag: '200Ah Quanta & more',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M7 3h10a1 1 0 0 1 1 1v2H6V4a1 1 0 0 1 1-1z" />
        <rect x="4" y="6" width="16" height="15" rx="1.5" />
        <path d="M12 10v6M9 13h6" />
      </svg>
    ),
  },
  {
    title: 'PWM & MPPT Charge Controllers',
    description: 'Protects your battery bank and squeezes more usable power from every panel.',
    tag: 'Smart charging',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M7 9h4v4H7zM14 9h3M14 13h3" />
      </svg>
    ),
  },
  {
    title: 'Stabilizers',
    description: 'Keeps voltage steady for sensitive appliances, freezers and office equipment.',
    tag: 'Automatic voltage regulation',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
      </svg>
    ),
  },
  {
    title: 'Solar Street & Garden Lights',
    description: 'All-in-one street lights and garden fixtures — no trenching or wiring needed.',
    tag: 'Dusk-to-dawn sensor',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Automatic Gate Openers',
    description: 'Solar-powered swing and sliding gate motors with remote and keypad access.',
    tag: 'Battery backup included',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="10" width="7" height="9" rx="1" />
        <rect x="14" y="4" width="7" height="15" rx="1" />
        <path d="M6.5 10V7a2 2 0 0 1 2-2h1" />
      </svg>
    ),
  },
  {
    title: 'Solar Water Pumps',
    description: 'Off-grid pumping for boreholes, farms and overhead tanks — sun in, water out.',
    tag: 'Submersible & surface',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v6M8 20l4-7 4 7M6 13h12" />
      </svg>
    ),
  },
];

function Products() {
  return (
    <section className="sec" id="products">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">What we sell</div>
            <h2>Everything on the roof, and everything behind it.</h2>
          </div>
          <p className="desc">Genuine components sized to your building, not the shelf. Every product below ships with installation support from our own technicians.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card reveal" key={product.title}>
              <div className="product-icon">{product.icon}</div>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <span className="tag">{product.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
