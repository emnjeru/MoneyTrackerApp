# Database Implementation Reference

## 1. Overview

The PesaCustodi application uses a multi-tier database architecture:

- **PostgreSQL:** Core transactional data (ACID-compliant)
- **Redis:** Ephemeral caching (sessions, rate limits, FX rates, AI results)
- **SQLite/IndexedDB:** Mobile/web offline storage
- **ClickHouse/BigQuery:** Analytics and OLAP queries

## 2. PostgreSQL Schema

### 2.1 Core Tables

#### users
- **Purpose:** User authentication and account management
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `email` VARCHAR(255) NOT NULL UNIQUE
  - `password_hash` VARCHAR(255) NOT NULL
  - `phone` VARCHAR(20)
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  - `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** email, created_at

#### profiles
- **Purpose:** Multi-profile support (personal, business, organization)
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `user_id` UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  - `profile_type` VARCHAR(20) NOT NULL
  - `name` VARCHAR(100) NOT NULL
  - `currency_code` CHAR(3) NOT NULL REFERENCES currencies(code)
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  - `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** user_id, profile_type

#### profile_memberships
- **Purpose:** Multi-user organization access (RBAC)
- **Columns:**
  - `id` SERIAL PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `user_id` UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  - `role` VARCHAR(20) NOT NULL (Owner, Admin, Editor, Viewer)
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id, user_id

#### wallets
- **Purpose:** Multi-wallet management per profile
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `currency_code` CHAR(3) NOT NULL REFERENCES currencies(code)
  - `current_balance` DECIMAL(18,2) DEFAULT 0.00 NOT NULL
  - `type` VARCHAR(20) (cash, bank, mobile_money, crypto, savings)
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  - `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id, currency_code

#### currencies
- **Purpose:** Currency reference data
- **Columns:**
  - `code` CHAR(3) PRIMARY KEY (e.g., KES, USD, EUR)
  - `name` VARCHAR(50) NOT NULL
  - `symbol` VARCHAR(10)
  - `decimal_places` INT DEFAULT 2 NOT NULL

#### transactions
- **Purpose:** Core transaction records
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `wallet_id` UUID NOT NULL REFERENCES wallets(id) ON DELETE CASCADE
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `date` TIMESTAMP NOT NULL
  - `amount` DECIMAL(18,2) NOT NULL
  - `currency_code` CHAR(3) NOT NULL REFERENCES currencies(code)
  - `type` VARCHAR(20) NOT NULL (income, expense, transfer)
  - `category_id` UUID REFERENCES categories(id) ON DELETE SET NULL
  - `merchant` VARCHAR(100)
  - `description` TEXT
  - `receipt_id` UUID REFERENCES attachments(id) ON DELETE SET NULL
  - `is_transfer` BOOLEAN DEFAULT false
  - `transfer_wallet_id` UUID REFERENCES wallets(id) ON DELETE SET NULL
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  - `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** wallet_id, profile_id, date, category_id

#### categories
- **Purpose:** Transaction categorization
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `type` VARCHAR(20) (income, expense)
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id

#### tags
- **Purpose:** Flexible transaction tagging
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `name` VARCHAR(50) NOT NULL
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id

#### transaction_tags
- **Purpose:** Many-to-many relationship for transaction tags
- **Columns:**
  - `transaction_id` UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE
  - `tag_id` UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE
- **Indexes:** transaction_id, tag_id

### 2.2 Budget & Goals

#### budgets
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `category_id` UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE
  - `amount` DECIMAL(18,2) NOT NULL
  - `period` VARCHAR(20) NOT NULL (monthly, weekly, custom)
  - `start_date` DATE
  - `end_date` DATE
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id, category_id

#### goals
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `target_amount` DECIMAL(18,2) NOT NULL
  - `current_amount` DECIMAL(18,2) DEFAULT 0.00 NOT NULL
  - `target_date` DATE
  - `achieved` BOOLEAN DEFAULT false
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id, target_date

### 2.3 Gamification

#### challenges
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `description` TEXT
  - `criteria` JSON
  - `start_date` DATE
  - `end_date` DATE
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id, start_date

#### user_challenges
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `user_id` UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  - `challenge_id` UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE
  - `progress` DECIMAL(5,2) DEFAULT 0.0
  - `completed_at` TIMESTAMP
- **Indexes:** user_id, challenge_id

#### badges
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `name` VARCHAR(100) NOT NULL
  - `description` TEXT
  - `criteria` JSON
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** name

#### user_badges
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `user_id` UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  - `badge_id` UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE
  - `awarded_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** user_id, badge_id

#### streaks
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `user_id` UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  - `type` VARCHAR(50) NOT NULL (daily_logging, weekly_logging)
  - `count` INT DEFAULT 0
  - `last_updated` TIMESTAMP
- **Indexes:** user_id, type

### 2.4 Debt & Loan Management

#### contacts
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `phone` VARCHAR(20)
  - `email` VARCHAR(100)
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id, name

#### debts
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `contact_id` UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE
  - `principal` DECIMAL(18,2) NOT NULL
  - `outstanding` DECIMAL(18,2) NOT NULL
  - `interest_rate` DECIMAL(5,2) DEFAULT 0.0
  - `start_date` DATE
  - `due_date` DATE
  - `status` VARCHAR(20) (active, paid, overdue)
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** profile_id, contact_id, due_date

#### debt_payments
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `debt_id` UUID NOT NULL REFERENCES debts(id) ON DELETE CASCADE
  - `transaction_id` UUID REFERENCES transactions(id) ON DELETE SET NULL
  - `amount` DECIMAL(18,2) NOT NULL
  - `paid_at` TIMESTAMP NOT NULL
- **Indexes:** debt_id, transaction_id

### 2.5 Notifications

#### notifications
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `user_id` UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  - `type` VARCHAR(50) (budget_alert, debt_reminder, goal_achieved)
  - `content` TEXT
  - `scheduled_at` TIMESTAMP
  - `sent_at` TIMESTAMP
  - `read_at` TIMESTAMP
- **Indexes:** user_id, scheduled_at, type

#### notification_preferences
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `user_id` UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  - `type` VARCHAR(50) NOT NULL
  - `enabled` BOOLEAN DEFAULT true
- **Indexes:** user_id, type

### 2.6 Subscriptions & Billing

#### subscriptions
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `user_id` UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  - `plan_tier` INT NOT NULL (1=Freemium, 2-5=Paid tiers)
  - `status` VARCHAR(20) NOT NULL (active, trial, expired, cancelled)
  - `start_date` DATE NOT NULL
  - `end_date` DATE
  - `trial_end_date` DATE
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** user_id, status

#### payments
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `subscription_id` UUID NOT NULL REFERENCES subscriptions(id) ON DELETE CASCADE
  - `amount` DECIMAL(18,2) NOT NULL
  - `date` TIMESTAMP NOT NULL
  - `provider` VARCHAR(50) (stripe, mpesa, paypal)
  - `receipt_url` VARCHAR(255)
- **Indexes:** subscription_id, date

### 2.7 Attachments & Recurring Transactions

#### attachments
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `transaction_id` UUID REFERENCES transactions(id) ON DELETE CASCADE
  - `path` VARCHAR(255) NOT NULL
  - `uploaded_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- **Indexes:** transaction_id

#### recurring_transactions
- **Columns:**
  - `id` UUID PRIMARY KEY
  - `profile_id` UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE
  - `wallet_id` UUID NOT NULL REFERENCES wallets(id) ON DELETE CASCADE
  - `amount` DECIMAL(18,2) NOT NULL
  - `currency_code` CHAR(3) NOT NULL REFERENCES currencies(code)
  - `category_id` UUID REFERENCES categories(id) ON DELETE SET NULL
  - `frequency` VARCHAR(20) NOT NULL (daily, weekly, monthly)
  - `next_date` DATE
  - `active` BOOLEAN DEFAULT true
- **Indexes:** profile_id, wallet_id, next_date

### 2.8 Stored Functions

#### process_recurring_transactions()
- Generates due transactions from recurring_transactions
- Updates next_date based on frequency

#### resolve_sync_conflicts()
- Resolves offline sync conflicts
- Uses timestamp-based last-write-wins policy

## 3. Redis Cache Structures

### 3.1 Session Management
- **Pattern:** `session:{sessionId}`
- **Purpose:** Authentication session data (JWT refresh tokens)
- **TTL:** 24 hours
- **Data:** JSON object with user_id, role, device_info

### 3.2 Rate Limiting
- **Pattern:** `rate_limit:{userId}:{endpoint}`
- **Purpose:** API rate-limiting counters
- **TTL:** 60 seconds
- **Data:** Integer counter

### 3.3 Exchange Rates
- **Pattern:** `fx_rate:{fromCurrency}:{toCurrency}`
- **Purpose:** Cached currency exchange rates
- **TTL:** 1 hour
- **Data:** Float rate value

### 3.4 AI Insights
- **Pattern:** `ai:insights:{userId}`
- **Purpose:** Cached AI-generated insights/results
- **TTL:** 6 hours
- **Data:** JSON object with insights, confidence scores

### 3.5 Password Reset
- **Pattern:** `pwreset:{token}`
- **Purpose:** One-time password reset tokens
- **TTL:** 15 minutes
- **Data:** user_id and timestamp

## 4. Analytics Schema (ClickHouse/BigQuery)

### 4.1 Event Tables

#### transaction_events
- **Columns:**
  - `event_id` UUID PRIMARY KEY
  - `user_id` UUID NOT NULL
  - `profile_id` UUID NOT NULL
  - `wallet_id` UUID NOT NULL
  - `amount` Float NOT NULL
  - `currency_code` String NOT NULL
  - `category_id` UUID
  - `timestamp` DateTime NOT NULL

### 4.2 Materialized Views

#### monthly_expense_summary
```sql
SELECT 
  profile_id, 
  toStartOfMonth(timestamp) AS month,
  category_id, 
  SUM(amount) AS total 
FROM transaction_events 
WHERE amount < 0
GROUP BY profile_id, month, category_id
```

#### user_retention_cohort
```sql
SELECT 
  signup_month, 
  month, 
  COUNT(DISTINCT user_id) AS users 
FROM user_signup_events 
GROUP BY signup_month, month
```

#### badge_unlocks
```sql
SELECT 
  user_id, 
  badge_id, 
  MAX(timestamp) AS unlocked_at 
FROM badge_events 
GROUP BY user_id, badge_id
```

## 5. SQLite (Mobile Offline) Schema

### 5.1 Local Tables (Mirror PostgreSQL)
- wallets
- transactions
- categories
- budgets
- goals
- debts
- contacts

### 5.2 Sync Metadata Columns
- `sync_status` TEXT (pending, synced, conflict)
- `last_modified` INTEGER (Unix timestamp)
- `server_version` INTEGER

### 5.3 Conflict Resolution
- Store both local and server versions during conflict
- Present user with merge UI
- Track resolution choice for learning

## 6. Data Migration Strategy

### Version Control
- Use migration tools (Drizzle, Flyway, Alembic)
- Semantic versioning for schema changes
- Rollback capability for each migration

### Deployment Process
1. Test migrations on staging database
2. Backup production data
3. Run migration with transaction support
4. Verify data integrity
5. Monitor for errors

## 7. Security & Access Control

### Row-Level Security (RLS)
- Enable RLS on sensitive tables (transactions, wallets, profiles)
- Users can only access their own data or shared profiles
- Admin roles have elevated access

### Encryption
- Encrypt sensitive columns (password_hash, payment details)
- Use database-level encryption at rest
- TLS for data in transit

### Audit Logging
- Log all data modifications (INSERT, UPDATE, DELETE)
- Track who, what, when for compliance
- Retain audit logs for specified period

## 8. Performance Optimization

### Indexing Strategy
- Index all foreign keys
- Index frequently queried columns (user_id, profile_id, date)
- Composite indexes for common query patterns
- Avoid over-indexing (impacts write performance)

### Partitioning
- Partition transactions table by date range
- Improve query performance for date-based reports
- Easier data archival

### Caching
- Cache frequently accessed reference data (currencies, categories)
- Use Redis for hot data (recent transactions, balances)
- Invalidate cache on writes

## 9. Backup & Recovery

### Automated Backups
- Daily full backups of PostgreSQL
- Hourly incremental backups
- Replicate to multiple regions
- Test restore process monthly

### Point-in-Time Recovery
- Enable WAL (Write-Ahead Logging)
- Retain logs for 30 days
- Support restore to any point within window
