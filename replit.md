# PesaCustodi - Finance Tracking Application

## Project Overview

**Product Name:** PesaCustodi  
**Type:** Mobile-first finance tracking application with PWA support  
**Platform:** React Native (Expo) for cross-platform deployment  
**Current Status:** MVP Development in Progress

## Vision

To empower individuals and small businesses to take control of their financial lives by providing a simple, intelligent, and flexible money-tracking application.

## Technology Stack

- **Frontend:** React Native with Expo Router
- **Navigation:** File-based routing (expo-router)
- **Language:** TypeScript
- **Styling:** Custom theme system with light/dark mode
- **State Management:** React hooks (Context API for production)
- **Backend (Planned):** Node.js with Express/Nest.js
- **Database (Planned):**
  - PostgreSQL (core transactional data)
  - Redis (caching, sessions, rate limiting)
  - SQLite/IndexedDB (offline storage)
  - ClickHouse/BigQuery (analytics)

## Project Structure

```
/app - Main application code (expo-router)
  /(tabs) - Tab-based navigation screens
    index.tsx - Dashboard screen
    explore.tsx - Transactions screen
    _layout.tsx - Tab navigation configuration

/components - Reusable UI components
  /common - Shared components (Card, Button)
  /dashboard - Dashboard-specific components (WalletCard)
  /transactions - Transaction components (TransactionItem)

/constants - App constants and theme configuration
  Theme.ts - Color palette, spacing, typography

/types - TypeScript type definitions
  index.ts - Core interfaces (Transaction, Wallet, Budget, etc.)

/data - Mock data for development
  mockData.ts - Sample transactions, wallets, budgets

/attached_assets - Reference PDFs
  - Finance Tracker PRD version 5.pdf
  - Development Rules and Coding Standards.pdf
  - Finance Tracker Database Implementation.pdf

/Reference Documentation
  - prd_reference.md - Product requirements summary
  - rules_reference.md - Coding standards and best practices
  - db_reference.md - Database schema reference
```

## Current Features (MVP)

### ✅ Implemented
1. **Dashboard Screen**
   - Total balance display across all wallets
   - Monthly income/expense summary
   - Wallet cards with balances
   - Recent transactions list

2. **Transactions Screen**
   - Complete transaction history
   - Sorted by date (newest first)
   - Category icons and colors
   - Amount formatting with currency

3. **UI Components**
   - Card component with theming
   - Button component with variants
   - WalletCard component
   - TransactionItem component

4. **Theme System**
   - Light and dark mode support
   - Brand colors (primary green: #10b981)
   - Consistent spacing and typography
   - Responsive design tokens

### 🚧 In Progress
- Additional screens (Wallets, Budgets, Reports)
- Transaction entry form
- Wallet management
- Budget tracking

### 📋 Planned
- Debt & loan management
- AI-powered insights
- SMS parsing (Tier 4a+)
- Voice-to-text entry (Tier 4b+)
- Multi-profile support
- Multi-currency support
- Offline-first architecture
- Backend API integration
- Database setup
- Authentication (OAuth2/JWT)
- PWA support

## Key Features by Tier

### Freemium (Tier 1)
- Single profile, single wallet
- Manual transaction entry
- Basic budgeting
- In-app + email alerts
- Cloud backup (mobile only)

### Tier 2 (Standard Personal)
- 2 profiles, 2 wallets per profile
- Import/export (CSV, Excel, PDF)
- PWA access

### Tier 3 (Advanced Personal)
- 3 profiles, 3 wallets per profile
- Debt & loan management with amortization
- "What-if" forecasting

### Tier 4a (Small Business)
- 5 profiles, 5 wallets per profile
- AI-powered insights
- SMS parsing
- Advanced analytics

### Tier 4b (Groups/Chamas)
- Unlimited profiles and wallets
- Multi-user access with RBAC
- Voice-to-text entry
- Collaboration dashboard

### Tier 5 (Enterprise)
- All features
- Enterprise collaboration
- Advanced forecasting
- Premium support
- White-label options

## Development Guidelines

### Security Standards
- OWASP Top 10 compliance
- Input validation and sanitization
- OAuth2/OIDC authentication
- JWT with HttpOnly cookies
- Rate limiting on all APIs
- No secrets in code

### Coding Standards
- **JavaScript/TypeScript:** Airbnb Style Guide
- **Testing:** Jest (unit), Cypress (E2E), >80% coverage
- **Documentation:** Docstrings on all functions
- **Observability:** OpenTelemetry instrumentation
- **CI/CD:** GitHub Actions with semantic versioning

### Testing Strategy
1. Unit tests for all business logic
2. Integration tests for API endpoints
3. E2E tests for critical user flows
4. Manual testing on iOS, Android, and web

## Running the Project

### Development
```bash
npm start          # Start Expo dev server on port 5000
npm run web        # Open web version
npm run android    # Run on Android emulator
npm run ios        # Run on iOS simulator
npm test           # Run tests
npm run lint       # Run linter
```

### Environment
- **Port:** 5000 (configured for Replit)
- **Platform:** Cross-platform (Android, iOS, Web)
- **Hot Reload:** Enabled

## User Preferences

(To be documented as preferences are discovered during development)

## Recent Changes

See [CHANGELOG.md](./CHANGELOG.md) for detailed change history.

### Latest Update: 2025-10-17
- Initial MVP structure created
- Dashboard and Transactions screens implemented
- Core UI components built
- Mock data system established
- Reference documentation created

## Next Steps

1. Create additional screens (Wallets, Budgets, Reports)
2. Implement transaction entry flow
3. Build wallet management features
4. Add budget tracking with progress indicators
5. Implement debt & loan calculator
6. Set up backend API structure
7. Configure database connections
8. Implement authentication flow
9. Add offline support
10. Deploy MVP for testing

## Notes

- All mock data is currently hardcoded for development
- Backend APIs are not yet implemented
- Database connections are not configured
- Authentication is not implemented
- This is a work in progress toward the full PRD vision
