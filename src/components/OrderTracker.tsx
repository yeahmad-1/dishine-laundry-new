import React, { useState } from 'react';

const OrderTracker: React.FC = () => {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const mockStatuses: Record<string, string> = {
    'DL-101': 'Picked Up - Currently being sorted.',
    'DL-102': 'In Progress - Washing and drying.',
    'DL-103': 'Ready - Waiting for delivery.',
    'DL-104': 'Delivered - Hope you like our service!',
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const id = orderId.toUpperCase();
    setStatus(mockStatuses[id] || 'Order ID not found. Please check your receipt.');
  };

  return (
    <section id="track" className="track-section">
      <div className="track-card">
        <h2 className="section-title">Track <span>Your Order</span></h2>
        <p>Enter your Order ID (e.g., DL-101) to check the current status of your laundry.</p>
        
        <form onSubmit={handleTrack} className="track-form">
          <input 
            type="text" 
            placeholder="Order ID" 
            value={orderId} 
            onChange={(e) => setOrderId(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary">Track Status</button>
        </form>

        {status && (
          <div className="status-result">
            <strong>Status:</strong> {status}
          </div>
        )}
      </div>
      <style>{`
        .track-section {
          background: var(--primary);
          color: var(--white);
          border-radius: 20px;
          margin: 80px auto;
          padding: 80px 40px;
        }
        .track-card {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }
        .track-section .section-title span {
          color: var(--white);
          opacity: 0.8;
        }
        .track-section p {
          margin-bottom: 2rem;
          opacity: 0.9;
        }
        .track-form {
          display: flex;
          gap: 10px;
          margin-bottom: 2rem;
        }
        .track-form input {
          flex: 1;
          padding: 15px;
          border-radius: 8px;
          border: none;
          font-size: 1.1rem;
        }
        .status-result {
          background: rgba(255, 255, 255, 0.1);
          padding: 20px;
          border-radius: 8px;
          font-size: 1.2rem;
          border-left: 4px solid var(--accent);
        }
        @media (max-width: 600px) {
          .track-form {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
};

export default OrderTracker;
