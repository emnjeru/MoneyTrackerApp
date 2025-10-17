# Development Rules and Coding Standards (Reference)

## 1. Observability & Diagnostics

### Instrumentation Requirements
- **Every component must be tagged** for end-to-end tracing
- Use **OpenTelemetry** for structured logs, traces, and metrics
- Embed unique IDs or semantic attributes in logs
- Add trace-span annotations at entry/exit of functions
- Instrument critical blocks for troubleshooting without additional work

### Implementation
```javascript
// Example: Trace annotation
const span = tracer.startSpan('createTransaction');
span.setAttribute('user.id', userId);
span.setAttribute('wallet.id', walletId);
// ... function logic
span.end();
```

## 2. Documentation & Comments

### Docstrings & Headers
- Every module, class, and function MUST have docstrings
- Describe: purpose, inputs, outputs, behavior
- Link to design notes or external specs where helpful

### Inline Comments
- Explain **why**, not what
- Clarify tricky algorithms or assumptions
- Do NOT duplicate code (e.g., "i = i + 1; // add one")
- Keep comments up to date when refactoring

### Best Practices
- Comments should "dispel confusion, not cause it"
- Use inline annotations for non-obvious logic and edge cases
- Remove outdated comments during refactoring

## 3. Input Validation & Sanitization

### Validation Strategy
- **Strict allow-list (whitelist) validation** for all external input
- Check: types, length, format, ranges, patterns
- Reject or sanitize anything unexpected
- Apply validation on both client and server

### Layered Defense
1. **Client-side:** Form validation for UX
2. **Server-side:** Re-validate to catch tampered requests
3. **Database:** Enforce constraints and types

### Examples
- Use built-in framework validators or JSON schemas
- Enforce numeric ranges, date formats, string lengths
- Sanitize/escape user content before rendering in HTML or SQL
- Never rely solely on "denylist" filters

## 4. Secure Coding (OWASP Top 10)

### SQL Injection Prevention
- **Always use parameterized queries/prepared statements**
- Never concatenate user input into SQL
- Use ORM query binding instead of string-building

```javascript
// ✅ GOOD
db.query('SELECT * FROM users WHERE id = ?', [userId]);

// ❌ BAD
db.query(`SELECT * FROM users WHERE id = ${userId}`);
```

### XSS Prevention
- Output-encode or sanitize all user/external content
- Use frameworks with auto-escaping (React, Handlebars)
- Validate and escape before rendering

### CSRF Prevention
- Enable CSRF tokens or anti-forgery mechanisms
- Include synchronized CSRF token in all state-changing requests
- Validate tokens server-side
- Set HTTP security headers globally:
  - Content-Security-Policy
  - X-Frame-Options
  - HSTS
  - X-Content-Type-Options

## 5. Authentication & Authorization

### Auth Protocols
- Use **OAuth2/OIDC** and **JWT** for authentication
- Store session tokens in **HttpOnly, Secure cookies with SameSite=Strict**
- **Never store tokens in localStorage** or JS-accessible storage

### Token Management
- Short-lived JWTs for access (15min expiry recommended)
- Refresh tokens managed by secure backend
- No tokens in URLs
- Always use HTTPS/TLS

### Authorization
- Enforce **RBAC (Role-Based Access Control)** on server
- Do not rely solely on client for authorization
- Re-validate permissions on every sensitive operation
- Implement refresh/revocation endpoints

## 6. Rate Limiting & Abuse Protection

### Implementation
- Rate limit all APIs (requests per minute per IP/user)
- Configure quotas or leaky-bucket limits on critical endpoints
- Use API gateways or middleware to enforce limits

### Monitoring
- Log and monitor spikes or repeated failures
- Implement CAPTCHAs or progressive delays for suspicious patterns
- Protect against: credential stuffing, DDoS, brute force

## 7. Testing Strategy

### Unit Tests (>80% coverage)
- **Framework:** Jest (JS/TypeScript), PyTest (Python), JUnit (Java)
- Test every function/component
- Mock external calls
- Cover edge cases and business logic

### Integration Tests
- Test interactions between components and services
- Use real or in-memory databases (Docker test containers)
- Test API endpoints with tools like Postman/Newman or supertest
- Verify frontend-backend communication

### End-to-End (E2E) Tests
- **Framework:** Cypress or Playwright
- Simulate user flows across full stack
- Test: login/signup, transactions, offline caching
- Run in CI (possibly on device cloud)

### Continuous Tests
- Run unit tests on every push
- Run integration tests on feature merges
- Schedule nightly full E2E suites
- Use code coverage and static analysis (linters)

## 8. CI/CD Pipeline (GitHub Actions / GitLab CI)

### Pipeline Stages
1. **Lint:** ESLint, flake8, golint (max-warnings=0)
2. **Test:** Unit → Integration → E2E
3. **Build:** Create immutable artifacts (Docker images, bundles)
4. **Deploy:** Push to registry, deploy by version tag

### Versioning & Tagging
- Use **semantic versioning** (v1.2.3)
- Tag release commits for deployable builds
- "Tag the release commit and let CI/CD deploy from that tag"
- Enable easy rollback by redeploying previous tags

### Deployment Best Practices
- Support blue/green or canary releases
- Maintain rollback ability
- Environment differentiation (dev, staging, prod)
- Automatic rollback triggers on monitoring failures
- Fast, reliable, automated, easy to maintain

## 9. Coding Style & Linting

### JavaScript/TypeScript
- Follow **Airbnb JavaScript Style Guide**
- Use **ESLint** with Airbnb config
- Auto-flag deviations before merging

### Python
- Follow **PEP 8** (official Python style guide)
- Use **flake8** or **pylint** for enforcement
- Use **black** or **autopep8** for auto-formatting

### Go
- Follow **Google's Go Style Guide**
- Use **go fmt** and **golint** in CI

### General Rules
- Enforce style checks as automated CI step
- Ensure all code passes lint before merging
- Maintain consistency in: naming, quotes, indentation

## 10. Modularity & Reuse

### Architecture Principles
- **Single Responsibility:** Each component/module has one domain
- **High Cohesion, Loose Coupling:** Clear interfaces, minimal dependencies
- **Avoid Monolithic Code:** No "god objects"

### Component Design
- Encapsulate data/state within modules
- Expose clear interfaces or props
- Share common utilities (formatting, validation) in libraries
- Don't duplicate code across components

### Dependency Management
- Explicitly declare and isolate dependencies
- Use package managers (npm, pip, go modules)
- Lock versions for reproducible builds
- Follow 12-factor principles

### Service-Oriented Approach
- Each service (auth, analytics) is independently deployable
- Own code repo and dependency set per service
- Avoid mixing unrelated concerns in one module

## 11. Change Log (CHANGELOG.md)

### Required Entries
- **Timestamp** of change
- **File(s) or module(s)** changed
- **Description** of change
- **Reason** for change

### Categories
- New features
- Bug fixes
- Refactors
- Enhancements
- Breaking changes

### Example Entry
```markdown
## [2025-10-17] - Transaction Module Enhancement
### Changed
- `src/services/TransactionService.ts`
- Added receipt attachment support
- **Reason:** Enable users to upload photos per PRD requirement
```

## 12. Security Checklist

### Before Deployment
- [ ] All forms sanitize input
- [ ] Rate limits active on all APIs
- [ ] Auth flows use secure tokens (HttpOnly cookies)
- [ ] CSRF protection enabled
- [ ] SQL queries use parameterized statements
- [ ] Output encoding for XSS prevention
- [ ] HTTPS/TLS enforced
- [ ] Security headers configured
- [ ] MFA implemented for sensitive operations
- [ ] Secrets never committed to repository

## 13. Observability Tagging

### Every Component Must Include
- Unique identifier for tracing
- Semantic attributes (user_id, transaction_id, etc.)
- Structured logging with context
- Error tracking with stack traces
- Performance metrics (latency, throughput)

### OpenTelemetry Integration
```javascript
const { trace } = require('@opentelemetry/api');

function processPayment(amount, userId) {
  const tracer = trace.getTracer('payment-service');
  const span = tracer.startSpan('processPayment');
  
  span.setAttribute('payment.amount', amount);
  span.setAttribute('user.id', userId);
  
  try {
    // Payment logic
    span.setStatus({ code: SpanStatusCode.OK });
  } catch (error) {
    span.recordException(error);
    span.setStatus({ code: SpanStatusCode.ERROR });
  } finally {
    span.end();
  }
}
```

## 14. Offline-First Best Practices

### Local Storage
- Use SQLite (mobile) or IndexedDB (web)
- Mirror critical tables (profiles, wallets, transactions, budgets)
- Add sync metadata (sync_status, last_modified)

### Conflict Resolution
- **Primary rule:** Last-write-wins by timestamp
- Show Conflict Resolver UI for conflicting edits
- Allow user to choose: Local, Server, or Merge
- No silent data loss

## 15. Summary of Key Rules

1. **Tag everything** for observability (OpenTelemetry)
2. **Document all code** with clear docstrings and comments
3. **Validate and sanitize** all external input (allow-list)
4. **Follow OWASP** for secure coding (no SQL injection, XSS, CSRF)
5. **Use OAuth2/JWT** with HttpOnly cookies for auth
6. **Rate limit all APIs** to prevent abuse
7. **Test comprehensively** (unit, integration, E2E, >80% coverage)
8. **Automate CI/CD** with semantic versioning and rollback
9. **Enforce coding styles** (Airbnb, PEP 8, etc.)
10. **Build modular, reusable components** with clear interfaces
11. **Maintain CHANGELOG.md** for all changes
12. **Never commit secrets** to repository
