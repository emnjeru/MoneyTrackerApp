# PesaCustodi - Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial project structure for PesaCustodi finance tracker
- Core type definitions and interfaces (Transaction, Wallet, Category, Budget, Goal, Debt)
- Theme configuration with light and dark mode support
- Mock data for MVP development and testing
- Reusable UI components:
  - Card component for consistent surface styling
  - Button component with variants (primary, secondary, danger, outline)
  - WalletCard component to display wallet information
  - TransactionItem component for transaction list items
- Dashboard screen with:
  - Total balance display
  - Monthly income and expense summary
  - Wallet cards
  - Recent transactions list
- Transactions screen with sorted transaction history
- Tab navigation with Dashboard and Transactions tabs
- Expo workflow configured to run on port 5000
- Reference documentation:
  - prd_reference.md (Product Requirements Document)
  - rules_reference.md (Development Rules and Coding Standards)
  - db_reference.md (Database Implementation Guide)

### Changed
- [2025-10-17] Updated app.json to configure PesaCustodi branding
- [2025-10-17] Updated package.json to use port 5000 for Expo server
- [2025-10-17] Modified tab layout to use finance app navigation structure

### Fixed
- [2025-10-17] Fixed monthly income/expense calculation to include year filter, preventing data contamination from previous years

### Technical Details
- **Stack:** React Native with Expo Router
- **Navigation:** File-based routing with expo-router
- **Styling:** TypeScript with custom theme system
- **State:** Mock data (to be replaced with API integration)
- **Compliance:** Following OWASP security guidelines, Airbnb coding standards

## Notes
- This is the initial MVP implementation
- Mock data is being used for all features
- Backend integration and API calls will be implemented in future releases
- Database setup (PostgreSQL, Redis, SQLite) is documented but not yet implemented
