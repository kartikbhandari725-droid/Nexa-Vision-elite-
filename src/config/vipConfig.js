/**
 * 💎 NexaVision Elite - VIP Membership Configuration
 * Made by NexaVision | Founder: Kartik Singh Bhandari
 */

export const VIP_TIERS = {
  FREE: 'free',
  SILVER: 'silver',
  GOLDEN: 'golden',
  DIAMOND: 'diamond',
  FOUNDER: 'founder'
};

// Founder tier - Lifetime free access
export const FOUNDER_CONFIG = {
  emails: [
    'kartikbhandari725@gmail.com'
  ],
  usernames: [
    'Kartik Singh Bhandari',
    'kartik singh bhandari',
    'kartiksinghbhandari'
  ],
  lifetime: true,
  price: 0
};

// VIP Tier Pricing & Features
export const VIP_TIERS_DATA = {
  [VIP_TIERS.FREE]: {
    name: 'Free',
    color: '#39FF14',
    price: 0,
    billingCycle: 'free',
    features: [
      'Basic workout library',
      'Limited AI Coach (5 queries/day)',
      'Basic dashboard',
      'Basic achievement system'
    ],
    icon: '🏃'
  },
  [VIP_TIERS.SILVER]: {
    name: 'Silver',
    color: '#C0C0C0',
    price: 9.99,
    yearlyPrice: 99.99,
    billingCycle: 'monthly',
    features: [
      'Advanced workout plans',
      'Unlimited AI Coach access',
      'Full exercise video library',
      'Progress tracking',
      'Ad-free experience',
      'Unlimited rep counter',
      'Silver member badge',
      'Priority support'
    ],
    icon: '🥈'
  },
  [VIP_TIERS.GOLDEN]: {
    name: 'Golden',
    color: '#FFD700',
    price: 19.99,
    yearlyPrice: 199.99,
    billingCycle: 'monthly',
    features: [
      'Everything in Silver +',
      'Priority AI Coach response',
      'Personalized meal plans',
      'Advanced analytics & insights',
      'Rep counter AI analysis',
      'Custom workout creation',
      'Golden member badge',
      'Early feature access',
      'VIP support channel'
    ],
    icon: '🥇'
  },
  [VIP_TIERS.DIAMOND]: {
    name: 'Diamond',
    color: '#00FFFF',
    price: 49.99,
    yearlyPrice: 499.99,
    billingCycle: 'monthly',
    features: [
      'Everything in Golden +',
      '1-on-1 virtual coaching (monthly)',
      'Nutrition optimization',
      'Leaderboard priority badge',
      'Custom meal planning',
      'Advanced form analysis',
      'Diamond member badge',
      'Exclusive coaching tips',
      'Priority feature requests',
      'Lifetime customer support'
    ],
    icon: '💎'
  },
  [VIP_TIERS.FOUNDER]: {
    name: 'Founder Elite',
    color: '#39FF14',
    price: 0,
    billingCycle: 'lifetime',
    lifetime: true,
    features: [
      'Everything in Diamond +',
      'Lifetime free access',
      'Founder badge & exclusive status',
      'Exclusive Founder community',
      'Direct feature request priority',
      'Lifetime premium support',
      'Special founder recognition',
      'Beta feature access',
      'Founder tier achievements',
      'Never expires'
    ],
    icon: '👑'
  }
};

// Feature access control
export const FEATURE_ACCESS = {
  unlimited_ai_coach: [VIP_TIERS.SILVER, VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  priority_ai_coach: [VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  personalized_meal_plans: [VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  advanced_analytics: [VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  rep_counter_analysis: [VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  virtual_coaching: [VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  custom_workouts: [VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  ad_free: [VIP_TIERS.SILVER, VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  early_access: [VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  priority_leaderboard: [VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  exclusive_badges: [VIP_TIERS.SILVER, VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER],
  vip_support: [VIP_TIERS.SILVER, VIP_TIERS.GOLDEN, VIP_TIERS.DIAMOND, VIP_TIERS.FOUNDER]
};

// VIP Status
export const VIP_STATUS = {
  ACTIVE: 'active',
  EXPIRED: 'expired',
  CANCELLED: 'cancelled',
  PENDING: 'pending'
};

// Function to check if user has feature access
export const hasFeatureAccess = (userVipTier, feature) => {
  if (!FEATURE_ACCESS[feature]) return false;
  return FEATURE_ACCESS[feature].includes(userVipTier);
};

// Function to check if email is founder
export const isFounderEmail = (email) => {
  return FOUNDER_CONFIG.emails.includes(email?.toLowerCase?.());
};

// Function to check if username is founder
export const isFounderUsername = (username) => {
  return FOUNDER_CONFIG.usernames.includes(username?.toLowerCase?.());
};

// Function to determine VIP tier for new user
export const determineVipTier = (email, username) => {
  if (isFounderEmail(email) || isFounderUsername(username)) {
    return VIP_TIERS.FOUNDER;
  }
  return VIP_TIERS.FREE;
};

export default {
  VIP_TIERS,
  FOUNDER_CONFIG,
  VIP_TIERS_DATA,
  FEATURE_ACCESS,
  VIP_STATUS,
  hasFeatureAccess,
  isFounderEmail,
  isFounderUsername,
  determineVipTier
};