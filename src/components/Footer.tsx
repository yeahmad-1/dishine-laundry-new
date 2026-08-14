import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <h3>Dishine<span>Laundry</span></h3>
          <p>The most trusted laundry service in the city. We care for your clothes like they are our own.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#book">Book Pickup</a></li>
          </ul>
        </div>
        <div className="footer-hours">
          <h4>Business Hours</h4>
          <ul>
            <li>Mon - Sat: 8:00 AM - 8:00 PM</li>
            <li>Sunday: 10:00 AM - 4:00 PM</li>
          </ul>
        </div>
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📧 support@dishinelaundry.com</p>
          <p>📞 +1 234 567 890</p>
          <p>📍 123 Laundry St, Clean City</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Dishine Laundry. All rights reserved.</p>
      </div>
      <style>{`
        .footer {
          background: var(--text-main);
          color: var(--white);
          padding: 80px 20px 40px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          margin-bottom: 60px;
        }
        .footer-about h3 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .footer-about h3 span {
          color: var(--secondary);
        }
        .footer h4 {
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          color: var(--secondary);
        }
        .footer ul li {
          margin-bottom: 10px;
        }
        .footer ul li a:hover {
          color: var(--secondary);
        }
        .footer-bottom {
          text-align: center;
          padding-top: 40px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-muted);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
