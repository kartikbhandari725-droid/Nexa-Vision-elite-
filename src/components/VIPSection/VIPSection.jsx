/**
 * 💎 VIP Membership Section
 * Display all VIP tier options
 */

import React, { useState } from 'react';
import VIPTierCard from './VIPTierCard';
import vipService from '../../services/vipService';
import { VIP_TIERS_DATA, VIP_TIERS } from '../../config/vipConfig';
import './VIPSection.css';

const VIPSection = ({ onTierSelect }) => {
  const [selectedTier, setSelectedTier] = useState(null);
  const currentTier = vipService.getCurrentTier();

  const handleTierSelect = (tier) => {
    setSelectedTier(tier);
    if (onTierSelect) {
      onTierSelect(tier);
    }
  };

  return (
    <div className="vip-section">
      <div className="vip-header">
        <h1>💎 Upgrade Your Fitness Journey</h1>
        <p>Choose the perfect plan for your goals</p>
      </div>

      <div className="vip-tiers-grid">
        {Object.entries(VIP_TIERS_DATA).map(([tierKey, tierData]) => (
          <VIPTierCard
            key={tierKey}
            tier={tierKey}
            tierData={tierData}
            onSelect={handleTierSelect}
            isCurrentTier={tierKey === currentTier}
          />
        ))}
      </div>

      <div className="vip-footer">
        <p>💳 Secure payments with Stripe | 🔒 Money-back guarantee</p>
      </div>
    </div>
  );
};

export default VIPSection;