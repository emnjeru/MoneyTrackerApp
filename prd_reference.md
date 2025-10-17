# PesaCustodi - Product Requirements Document (Reference)

## 1. Product Overview

**Product Name:** PesaCustodi  
**Vision:** Empower individuals and small businesses to take control of their financial lives through simple, intelligent, flexible money-tracking  
**Mission:** Make expense and income tracking effortless and insightful

### Problem Statement
- Low visibility of spending (users forget transactions)
- High borrowing leading to debt traps
- Fragmented financial behavior across multiple wallets
- Complex or basic tools that don't fit regional needs
- Lack of localized features (SMS receipts, mobile money, informal lending)

### Value Proposition
- **Ease of Use:** Record transactions in under 5 seconds
- **Intelligence:** AI-powered insights, anomaly detection, forecasting
- **Flexibility:** Multi-wallet, multi-profile, multi-currency support
- **Behavioral Nudges:** Budget planners, alerts, debt modules
- **Accessibility:** Tiered subscription from free to enterprise
- **Localization:** SMS parsing, mobile money support, regional features

## 2. Core Features (MVP - Must Have)

### 2.1 Multi-Wallet Support
- Multiple wallet types: cash, bank, mobile money (M-Pesa, Airtel), crypto, savings
- Categorize transactions per wallet
- Transfer between wallets with tracking
- **Freemium:** Single wallet only
- **Tier 2+:** Multiple wallets per profile

### 2.2 Multi-Profile Support
- Switch between personal, side-hustle, small-business profiles
- Each profile has its own wallets, budgets, reports
- Organization profiles support shared access with permissions
- **Profile Limits:**
  - Freemium: 1 profile, 1 wallet
  - Tier 2: 2 profiles, 2 wallets per profile
  - Tier 3: 3 profiles, 3 wallets per profile
  - Tier 4a: 5 profiles, 5 wallets per profile
  - Tier 4b/5: Unlimited profiles and wallets

### 2.3 Transaction Recording
- Simple 3-step manual entry
- AI-assisted categorization based on history
- Receipt attachment (photo upload)
- **Premium:** SMS parsing, voice-to-text entry

### 2.4 Debt & Loan Management
- Record borrowed/lent money (friends, chama, business)
- Assign loans to contacts
- Repayment tracking with balances
- Loan amortization calculator (for SMEs)

### 2.5 Budget & Goal Setting
- Create budgets (monthly, category-based)
- Real-time tracking and alerts
- Savings goals with target amounts and dates
- Recurring transactions support
- **Alerts:** In-app + Email (Freemium), +SMS (Tier 4+)

### 2.6 Reports & Insights
- Income vs Expense breakdown
- Top spending categories & merchants
- Cash flow analysis across wallets/profiles
- Export (PDF, Excel, CSV) - Tier 2+
- **AI Insights:** Tier 4a+ only

### 2.7 Engagement & Gamification
- Streak tracking (daily/weekly logging)
- Badges & milestones
- Challenges (savings, debt reduction, zero overspending)
- Level system with XP points
- Personalized nudges
- Optional leaderboards for groups

### 2.8 Web Portal / PWA
- Full web interface for transactions, analytics, reports
- Responsive design (desktop/tablet)
- Advanced filters and dashboards
- Bulk transaction edits and CSV import/export
- Administrative panel for group accounts
- Secure login and data sync
- Push notifications via PWA standards
- **Access:** Tier 2+ only

## 3. Subscription Tiers

| Feature | Freemium (T1) | Tier 2 | Tier 3 | Tier 4a (Small Biz) | Tier 4b (Groups) | Tier 5 (Enterprise) |
|---------|---------------|--------|--------|---------------------|------------------|---------------------|
| Profiles | 1 | 2 | 3 | 5 | Unlimited | Unlimited |
| Wallets per Profile | 1 | 2 | 3 | 5 | Unlimited | Unlimited |
| Manual Entry | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Receipt Attachment | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Import/Export | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| SMS Parsing | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Voice Entry | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| Budget Planner | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Alerts | In-app + Email | In-app + Email | In-app + Email | In-app + Email | In-app + SMS + Email | In-app + SMS + Email |
| AI Insights | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| "What-if" Forecasting | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Debt & Loan Module | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Multi-User/RBAC | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| PWA Access | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |

## 4. Key User Flows

### Flow A: User Registration & Onboarding
1. Choose auth method (Email, Google, Facebook)
2. Create profile (Personal, Business, Organization)
3. Complete financial health questionnaire (optional)
4. Create first wallet
5. Tour/tutorial of key features
6. Add first transaction

### Flow B: Manual Transaction Entry
1. Click "+" → "Add Transaction"
2. Fill: Amount, Category, Wallet, Date, Description
3. Optional: Attach receipt, add tags
4. Save → Wallet balance updates
5. Success confirmation

### Flow C: Budget Creation & Tracking
1. Budgets → Create Budget
2. Select category, wallet, or profile-wide
3. Set amount and period (monthly/weekly)
4. App tracks progress with visual indicators
5. Alerts at 75%, 90%, 100% thresholds

### Flow D: Debt/Loan Management
1. Debts → Add Debt/Loan
2. Enter: Contact, Principal, Interest, Term
3. System generates amortization schedule
4. Mark payments as made
5. Track outstanding balance

### Flow E: Subscription Management
1. Settings → Subscription
2. View current tier and features
3. Compare upgrade options
4. Select tier → Payment flow
5. Confirm → Features unlocked immediately

### Flow F: SMS Parsing (Android)
1. Settings → Enable SMS Auto-Capture
2. Grant READ_SMS permission
3. App monitors financial SMS (M-Pesa, banks)
4. Parses and creates pending transactions
5. User reviews in Inbox → Confirm/Edit/Ignore
6. Duplicate detection prevents redundancy

### Flow G: Multi-Wallet Transfer
1. Wallets → Transfer
2. Select From and To wallets
3. Enter amount → App shows FX conversion (if different currencies)
4. Optional: Add note, transaction charges
5. Confirm → Creates linked debit/credit transactions

### Flow H: Budget Planner (Multi-wallet)
1. Create budget per category/wallet/profile
2. Choose recurrence or one-time
3. For multi-wallet: profile aggregate in base currency
4. Progress bar + alerts during month
5. AI suggestions based on history (Tier 4a+)

### Flow I: Export Transactions
1. Reports → Export
2. Choose: Profile, Wallet, Date range, Categories
3. Select format (CSV, Excel, PDF)
4. Optional: Include attachments (PDF zip)
5. Download or email

### Flow J: Multi-User Invite (Groups/Chamas)
1. Org Profile → Team → Invite Member
2. Enter email + assign role (Owner, Admin, Editor, Viewer)
3. Invite sent with secure token
4. Invitee accepts → Linked to org profile
5. Audit log tracks all changes

### Flow K: Loan Calculator
1. Tools → Loan Calculator
2. Enter: Principal, APR, Term, Frequency
3. View amortization schedule
4. Optional: Import as Debt with scheduled payments
5. Integrate with budget planner

### Flow L: Offline Entry & Sync
1. Create/edit transactions while offline
2. Changes saved locally with sync_status: pending
3. On reconnect → Batch sync to backend
4. Conflict resolution: last-write-wins or manual merge
5. No data loss guarantee

### Flow M: Security & MFA
1. Settings → Security → Enable MFA
2. Choose: Email code, SMS, or WhatsApp
3. Verify phone (if SMS/WhatsApp)
4. On login: Password + MFA code
5. "Remember device" option available

### Flow N: AI Insights Consent
1. Activate AI features → Consent modal
2. Explains data sent to LLMs (anonymized)
3. Options: Enable / Local processing / Disable
4. AI results labeled with confidence score
5. Feedback mechanism to improve suggestions

## 5. Technical Requirements

### 5.1 Platform Support
- **Mobile:** Android & iOS (React Native)
- **Web:** Progressive Web App (PWA)
- **Offline-first:** Full functionality without internet
- **Sync:** Automatic when online

### 5.2 Security
- OAuth2/OIDC for authentication
- JWT for session management
- MFA support (Email, SMS, WhatsApp)
- Biometric/PIN lock
- Local encryption
- Optional cloud backup
- OWASP compliance mandatory

### 5.3 Performance
- Transaction entry < 5 seconds
- App loads < 3 seconds
- Sync completes within 10 seconds (typical)
- Supports 10,000+ transactions per profile

### 5.4 Localization
- Multi-currency support with real-time FX
- SMS parsing for regional providers (M-Pesa, Airtel, banks)
- Date/number formats per locale
- Multi-language support (English, Swahili, etc.)

### 5.5 Data & Analytics
- PostgreSQL for core data (ACID compliance)
- Redis for caching (sessions, rates, AI results)
- SQLite/IndexedDB for offline storage
- ClickHouse/BigQuery for analytics
- Kafka for event streaming

## 6. Success Metrics (Year 1)

- **Engagement:** 50% of users log transactions weekly
- **Conversion:** 5-10% of freemium users upgrade to paid
- **Retention:** ≥40% of users active after 90 days
- **Adoption:** 10,000 monthly active users
- **Behavioral Impact:** Measured reduction in untracked expenses

## 7. Out of Scope (Phase 1)

- Direct bank/fintech API integrations
- Complex investment tracking (stocks, crypto, real estate)
- Payroll or tax compliance modules
- AI financial advisory beyond spending/borrowing insights
- Full accounting features (double-entry bookkeeping)
- Marketplace integrations (bill payments, remittances)
