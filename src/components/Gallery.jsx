import { useState } from 'react';
import { galleryImages } from '../data/galleryImages';

function Gallery() {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section className="sec sec-cream" id="gallery">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">See the work</div>
            <h2>Inside our showroom &amp; recent installs.</h2>
          </div>
          <p className="desc">Every branch stocks live demo units, so you can see and touch a panel, inverter or gate motor before it goes on your roof.</p>
        </div>

        <div className="gallery-grid reveal">
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              className={`gallery-card ${index === 0 ? 'featured' : ''}`}
              onClick={() => setActiveImage(image)}
              aria-label={`Open ${image.caption} gallery image`}
            >
              <img src={image.src} alt={image.alt} />
              <div className="gallery-overlay">
                <span className="gallery-tag">{image.caption}</span>
                <strong>{image.description}</strong>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeImage && (
        <div className="gallery-lightbox" onClick={() => setActiveImage(null)} role="dialog" aria-modal="true">
          <div className="gallery-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="gallery-close" onClick={() => setActiveImage(null)} aria-label="Close image preview">
              ×
            </button>
            <img src={activeImage.src} alt={activeImage.alt} />
            <div className="gallery-lightbox-meta">
              <span>{activeImage.caption}</span>
              <p>{activeImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
