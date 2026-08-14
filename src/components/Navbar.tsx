import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="logo">
          <h1>Dishine<span>Laundry</span></h1>
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#track">Track Order</a></li>
          <li><a href="#book" className="btn btn-primary">Book Now</a></li>
        </ul>
      </div>
      <style>{`
        .navbar {
          background: var(--white);
          padding: 20px 0;
          box-shadow: var(--shadow);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
        }
        .logo h1 {
          font-size: 1.5rem;
          margin-bottom: 0;
          color: var(--text-main);
        }
        .logo span {
          color: var(--primary);
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }
        .nav-links a:hover {
          color: var(--primary);
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
