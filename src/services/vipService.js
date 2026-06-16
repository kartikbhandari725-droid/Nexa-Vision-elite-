/**
 * 💎 VIP Service - Handle VIP tier logic and subscriptions
 * Made by NexaVision | Founder: Kartik Singh Bhandari
 */

import {
  VIP_TIERS,
  VIP_STATUS,
  FOUNDER_CONFIG,
  hasFeatureAccess,
  isFounderEmail,
  isFounderUsername,
  determineVipTier
} from '../config/vipConfig';

class VIPService {
  constructor() {
    this.storageKey = 'nexavision_vip_user';
  }

  /**
   * Initialize VIP tier for new user
   */
  initializeUserVIP(userData) {
    const { email, name } = userData;
    const vipTier = determineVipTier(email, name);

    const vipData = {
      userId: userData.id || Date.now().toString(),
      name,
      email,
      vipTier,
      vipStatus: VIP_STATUS.ACTIVE,
      subscriptionStartDate: new Date().toISOString(),
      subscriptionEndDate: vipTier === VIP_TIERS.FOUNDER ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      isFounder: vipTier === VIP_TIERS.FOUNDER,
      paymentMethod: vipTier === VIP_TIERS.FOUNDER ? 'founder' : 'free_trial'
    };

    this.saveVIPData(vipData);
    return vipData;
  }

  /**
   * Get current user VIP data from localStorage
   */
  getVIPData() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : null;
  }

  /**
   * Save VIP data to localStorage
   */
  saveVIPData(vipData) {
    localStorage.setItem(this.storageKey, JSON.stringify(vipData));
    return vipData;
  }

  /**
   * Upgrade user VIP tier
   */
  upgradeVIPTier(newTier, paymentMethod = 'stripe') {
    const vipData = this.getVIPData();
    if (!vipData) throw new Error('User VIP data not found');

    vipData.vipTier = newTier;
    vipData.vipStatus = VIP_STATUS.ACTIVE;
    vipData.subscriptionStartDate = new Date().toISOString();
    vipData.subscriptionEndDate = newTier === VIP_TIERS.FOUNDER ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    vipData.paymentMethod = paymentMethod;

    return this.saveVIPData(vipData);
  }

  /**
   * Check if user has access to a specific feature
   */
  hasFeature(feature) {
    const vipData = this.getVIPData();
    if (!vipData) return false;
    return hasFeatureAccess(vipData.vipTier, feature);
  }

  /**
   * Check if subscription is active and not expired
   */
  isSubscriptionActive() {
    const vipData = this.getVIPData();
    if (!vipData) return false;

    if (vipData.isFounder || vipData.vipTier === VIP_TIERS.FOUNDER) {
      return true;
    }

    if (vipData.vipStatus !== VIP_STATUS.ACTIVE) return false;

    const expiryDate = new Date(vipData.subscriptionEndDate);
    return new Date() < expiryDate;
  }

  /**
   * Check if user is founder tier
   */
  isFounder() {
    const vipData = this.getVIPData();
    return vipData && vipData.isFounder;
  }

  /**
   * Get user's current VIP tier
   */
  getCurrentTier() {
    const vipData = this.getVIPData();
    return vipData?.vipTier || VIP_TIERS.FREE;
  }

  /**
   * Cancel subscription
   */
  cancelSubscription() {
    const vipData = this.getVIPData();
    if (!vipData) throw new Error('User VIP data not found');

    if (vipData.isFounder) {
      throw new Error('Cannot cancel founder subscription');
    }

    vipData.vipTier = VIP_TIERS.FREE;
    vipData.vipStatus = VIP_STATUS.CANCELLED;

    return this.saveVIPData(vipData);
  }

  /**
   * Clear VIP data on logout
   */
  clearVIPData() {
    localStorage.removeItem(this.storageKey);
  }

  /**
   * Validate founder access
   */
  validateFounderAccess(email, username) {
    return isFounderEmail(email) || isFounderUsername(username);
  }
}

export default new VIPService();