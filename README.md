# 🚀 NexaVision Elite - Premium AI Fitness App

**Made by NexaVision** | Founder: Kartik Singh Bhandari

A cutting-edge AI-powered fitness application with real-time rep counting, personalized workout plans, intelligent coaching, and competitive leaderboards.

## 🎯 Features

### 🔐 Authentication & Onboarding
- Signup/Login system with user data persistence
- User profile collection (Name, Age, Gender, Fitness Goal, Weight, Height)
- Permanent data storage with localStorage & Firebase
- Welcoming congratulations screen
- Auto-redirect to dashboard

### 💎 VIP MEMBERSHIP TIERS
Premium subscription system with 4 exclusive tiers:

#### 🥈 SILVER TIER
- Advanced workout plans
- Basic AI Coach unlimited access
- Exercise video library
- Progress tracking
- Monthly: $9.99 | Yearly: $99.99

#### 🥇 GOLDEN TIER
- Everything in Silver +
- Priority AI Coach response
- Personalized meal plans
- Advanced analytics & insights
- Rep counter AI analysis
- Monthly: $19.99 | Yearly: $199.99

#### 💎 DIAMOND TIER
- Everything in Golden +
- 1-on-1 virtual coaching (monthly)
- Custom workout creation
- Nutrition optimization
- Leaderboard priority badge
- Early access to new features
- Monthly: $49.99 | Yearly: $499.99

#### 👑 FOUNDER TIER (LIFETIME FREE)
- **EXCLUSIVE MEMBERS:**
  - Username: Kartik Singh Bhandari
  - Email: kartikbhandari725@gmail.com
- Everything in Diamond Tier +
- Lifetime free access
- Founder badge & status
- Exclusive Founder community
- Direct feature request priority
- Never expires

**Special VIP Benefits Across All Tiers:**
- Ad-free experience
- Unlimited rep counter sessions
- Global leaderboard priority ranking
- Exclusive achievement badges
- Early feature access
- VIP support channel

### 🏠 Elite Dashboard
- User profile card with stats
- Fitness goal tracking
- Calories burned tracker
- Workout streak counter
- Daily/weekly progress analytics
- Water intake tracker
- Sleep tracker
- BMI calculator
- Weekly performance analytics
- **VIP Badge Display** (if member)
- **Premium Feature Indicators**

### 🤖 Nexa AI Coach
- AI-powered fitness chatbot (ChatGPT-like interface)
- Personalized workout plan generation
- Diet plan recommendations
- Exercise form corrections
- Beginner to advanced guidance
- Real-time fitness motivations
- **Premium:** Priority response times for VIP members

### 🎥 AI Exercise Video System
- 100+ exercises with detailed instructions
- Difficulty levels (Beginner, Intermediate, Advanced)
- Muscle group targeting
- Sets, reps, and rest time specifications
- AI video demonstrations
- Exercise library: Push-ups, Squats, Planks, Pull-ups, Burpees, Lunges, Running Drills, Jump Rope

### 🏋️ Smart Workout Generator
- Auto-generated workout plans based on:
  - **Levels:** Beginner, Intermediate, Advanced
  - **Goals:** Weight Loss, Muscle Gain, Strength, Running, Home Workout, Gym Workout

### 📊 AI Rep Counter
- Real-time rep counting using device camera
- Supports: Push-ups, Squats, Lunges, Sit-ups
- Live analytics:
  - Rep count
  - Calories burned
  - Workout duration
- **Premium:** Advanced form analysis for VIP members

### 🏆 Elite Leaderboard
- Running leaderboard (Distance, Time, Speed, Weekly Rank)
- Gym leaderboard (Sets, Reps, Strength Score)
- Global rankings and competitive features
- **VIP Badge Display** on leaderboard

### 🎯 Achievement System
- Badge collection:
  - First Workout
  - 7 Day Streak
  - 30 Day Streak
  - 1000 Reps
  - Elite Athlete
  - Silver Member
  - Golden Member
  - Diamond Member
  - Founder Elite
- XP Level System (Level 1 → Level 100)
- **Exclusive VIP Badges**

### 🔔 Smart Notifications
- Workout reminders
- Water intake reminders
- Sleep reminders
- Motivation messages
- **Premium:** Personalized coaching tips for members

## 🎨 Design Theme
- Premium futuristic aesthetic
- Black background
- Neon green accents
- Silver highlights
- Dark mode enabled
- Responsive mobile-first design
- **VIP Tier Color Coding:**
  - Silver Tier: Silver (#C0C0C0)
  - Golden Tier: Gold (#FFD700)
  - Diamond Tier: Cyan (#00FFFF)
  - Founder Tier: Neon Green (#39FF14)

## 📱 Technical Stack
- React / React Native
- Firebase Authentication & Realtime Database
- Stripe/Razorpay Integration (for VIP subscriptions)
- TensorFlow.js (for AI rep counter)
- GPT API Integration (for Nexa AI Coach)
- Responsive CSS & Animations
- Offline support
- Progressive Web App (PWA)

## 🚀 User Flow
```
Open App
    ↓
Splash Screen
    ↓
Signup/Login
    ↓
Welcome Screen
    ↓
Congratulations Screen
    ↓
VIP Membership Tier Selection (Optional)
    ↓
Dashboard (with VIP features if subscribed)
    ↓
AI Coach / Workouts / Rep Counter / Leaderboard / Achievements
```

## 📦 Project Structure
```
Nexa-Vision-elite-/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── splash-screen.png
├── src/
│   ├── components/
│   │   ├── VIPSection/
│   │   │   ├── VIPSection.jsx
│   │   │   ├── VIPSection.css
│   │   │   ├── VIPTierCard.jsx
│   │   │   └── VIPTierCard.css
│   │   ├── AuthSystem/
│   │   ├── Dashboard/
│   │   ├── AiCoach/
│   │   └── ...
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── VIPTiers.jsx
│   │   ├── Dashboard.jsx
│   │   └── ...
│   ├── services/
│   │   ├── auth.js
│   │   ├── vipService.js
│   │   ├── paymentService.js
│   │   └── ...
│   ├── config/
│   │   └── vipConfig.js
│   ├── styles/
│   │   ├── vip.css
│   │   └── ...
│   ├── App.jsx
│   └── index.jsx
├── package.json
└── README.md
```

## 🔐 VIP Database Schema
```javascript
// User Document
{
  userId: string,
  name: string,
  email: string,
  vipTier: "free" | "silver" | "golden" | "diamond" | "founder",
  vipStatus: "active" | "expired" | "cancelled",
  subscriptionStartDate: timestamp,
  subscriptionEndDate: timestamp,
  paymentMethod: string,
  isFounder: boolean,
  vipBadge: string
}

// VIP Configuration
{
  silver: { price: 9.99, features: [...], billingCycle: "monthly" },
  golden: { price: 19.99, features: [...], billingCycle: "monthly" },
  diamond: { price: 49.99, features: [...], billingCycle: "monthly" },
  founder: { price: 0, features: [...], lifetime: true, emails: ["kartikbhandari725@gmail.com"] }
}
```

## 👑 Founder Access Configuration
```javascript
// Founder tier automatically activated for:
FOUNDER_EMAILS = [
  "kartikbhandari725@gmail.com"
]

FOUNDER_USERNAMES = [
  "Kartik Singh Bhandari",
  "kartik singh bhandari"
]

// On account creation with above credentials:
// - VIP Tier: "founder"
// - Status: "active"
// - Expiry: Never (lifetime)
// - Features: All premium + exclusive founder badge
```

## 🔧 Installation & Setup
```bash
git clone https://github.com/kartikbhandari725-droid/Nexa-Vision-elite-.git
cd Nexa-Vision-elite-
npm install
npm start
```

## 🌟 Status
🚀 Project initialized with VIP membership system ready for development!

---

**Made by NexaVision** | Premium Fitness Technology
**Founder:** Kartik Singh Bhandari