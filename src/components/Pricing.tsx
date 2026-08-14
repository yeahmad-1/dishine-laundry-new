import React from 'react';

const Pricing: React.FC = () => {
  const prices = [
    { item: 'Shirt / T-shirt', wash: '$2.00', dry: '$5.00' },
    { item: 'Trousers / Jeans', wash: '$3.00', dry: '$6.00' },
    { item: 'Suit (2 Piece)', wash: '-', dry: '$15.00' },
    { item: 'Dress', wash: '$5.00', dry: '$12.00' },
    { item: 'Blanket / Quilt', wash: '$10.00', dry: '$20.00' },
    { item: 'Curtains (per m)', wash: '$4.00', dry: '$8.00' },
  ];

  return (
    <section id="pricing">
      <h2 className="section-title">Transparent <span>Pricing</span></h2>
      <div className="pricing-table-container">
        <table className="pricing-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Wash & Fold</th>
              <th>Dry Cleaning</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((p, index) => (
              <tr key={index}>
                <td>{p.item}</td>
                <td>{p.wash}</td>
                <td>{p.dry}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <style>{`
        .pricing-table-container {
          overflow-x: auto;
          background: var(--white);
          border-radius: 15px;
          box-shadow: var(--shadow);
        }
        .pricing-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .pricing-table th, .pricing-table td {
          padding: 20px;
          border-bottom: 1px solid var(--border);
        }
        .pricing-table th {
          background: var(--bg-light);
          font-weight: 700;
          color: var(--primary);
        }
        .pricing-table tr:last-child td {
          border-bottom: none;
        }
        .pricing-table tr:hover {
          background: var(--bg-light);
        }
      `}</style>
    </section>
  );
};

export default Pricing;
