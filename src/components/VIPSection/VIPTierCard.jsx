/**
 * 💎 VIP Tier Card Component
 * Displays individual VIP tier information
 */

import React from 'react';
import './VIPTierCard.css';

const VIPTierCard = ({ tier, tierData, onSelect, isCurrentTier }) => {
  return (
    <div className={`vip-tier-card ${tier} ${isCurrentTier ? 'active' : ''}`}>
      <div className="tier-header">
        <span className="tier-icon">{tierData.icon}</span>
        <h3 className="tier-name">{tierData.name}</h3>
      </div>

      <div className="tier-price">
        {tierData.lifetime ? (
          <div className="lifetime-badge">⭐ LIFETIME</div>
        ) : (
          <>
            <span className="price">${tierData.price}</span>
            <span className="period">/month</span>
            {tierData.yearlyPrice && (
              <span className="yearly-price">or ${tierData.yearlyPrice}/year</span>
            )}
          </>
        )}
      </div>

      <ul className="features-list">
        {tierData.features.map((feature, index) => (
          <li key={index} className="feature-item">
            <span className="checkmark">✓</span>
            <span className="feature-text">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`select-button ${isCurrentTier ? 'current' : ''}`}
        onClick={() => onSelect(tier)}
        disabled={isCurrentTier}
      >
        {isCurrentTier ? '✓ Current Tier' : 'Select Plan'}
      </button>
    </div>
  );
};

export default VIPTierCard;