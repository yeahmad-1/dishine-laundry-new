import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Wash & Fold',
      description: 'Daily wear clothes washed, dried and neatly folded.',
      icon: '🧺'
    },
    {
      title: 'Dry Cleaning',
      description: 'Professional cleaning for your delicate and formal wear.',
      icon: '👔'
    },
    {
      title: 'Ironing',
      description: 'Steam pressing to give your clothes a crisp, new look.',
      icon: '💨'
    },
    {
      title: 'Bedding & Linen',
      description: 'Special care for your bed sheets, blankets, and curtains.',
      icon: '🛏️'
    }
  ];

  return (
    <section id="services">
      <h2 className="section-title">Our <span>Services</span></h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
      <style>{`
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }
        .service-card {
          background: var(--bg-light);
          padding: 40px 30px;
          border-radius: 15px;
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow);
          background: var(--white);
        }
        .service-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          display: block;
        }
        .service-card h3 {
          margin-bottom: 1rem;
        }
        .service-card p {
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
};

export default Services;
