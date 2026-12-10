# TenantOS — Multi-Tenant B2B SaaS Architecture

A multi-tenant B2B SaaS platform built with Node.js, Express, MongoDB, and React featuring wildcard subdomain routing, isolated tenant data, dynamic Role-Based Access Control (RBAC), white-label branding, and metered billing.

## Development Roadmap
- **Week 1:** Subdomain tenant resolution in Express, master tenant mapping database, and subdomain-aware React login UI.
- **Week 2:** Isolated MongoDB connection pooling per tenant and dynamic CSS theme/logo context provider.
- **Week 3:** Granular RBAC permission engine (`Subject -> Action -> Resource`) and tenant role management dashboard.
- **Week 4:** API usage tracking with Stripe metered billing sync and permission-gated UI navigation.
