import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <h1>Fresh Clothes, <span>Delivered</span> to Your Door</h1>
        <p>Premium laundry and dry cleaning services with free pickup and delivery. Your convenience is our priority.</p>
        <div className="hero-btns">
          <a href="#book" className="btn btn-primary">Schedule a Pickup</a>
          <a href="#services" className="btn btn-outline">Our Services</a>
        </div>
      </div>
      <div className="hero-image">
        {/* Placeholder for an image */}
        <div className="image-placeholder">
           <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="laundry-icon">
             <path d="M5 22h14"></path>
             <path d="M5 2h14"></path>
             <path d="M12 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"></path>
             <path d="m19 2-1 4"></path>
             <path d="m5 2 1 4"></path>
             <path d="M19 22l-1-4"></path>
             <path d="M5 22l1-4"></path>
           </svg>
        </div>
      </div>
      <style>{`
        .hero-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
          min-height: 80vh;
        }
        .hero-content {
          flex: 1;
        }
        .hero-content h1 {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
        }
        .hero-content p {
          font-size: 1.25rem;
          color: var(--text-muted);
          margin-bottom: 2rem;
          max-width: 500px;
        }
        .hero-btns {
          display: flex;
          gap: 15px;
        }
        .btn-outline {
          border: 2px solid var(--primary);
          color: var(--primary);
          padding: 10px 22px;
          border-radius: 8px;
          font-weight: 600;
        }
        .hero-image {
          flex: 1;
          display: flex;
          justify-content: center;
        }
        .image-placeholder {
          width: 100%;
          max-width: 500px;
          height: 400px;
          background: var(--bg-light);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }
        .laundry-icon {
          opacity: 0.2;
        }
        @media (max-width: 992px) {
          .hero-section {
            flex-direction: column;
            text-align: center;
            padding-top: 40px;
          }
          .hero-content p {
            margin: 0 auto 2rem;
          }
          .hero-btns {
            justify-content: center;
          }
          .hero-content h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
