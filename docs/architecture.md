# Architecture: smartFlow-docs

## 1. Overview
smartFlow-docs is a web application for document management.
A Next.js frontend communicates with a Node.js REST API,
which stores data in a PostgreSQL database.

```mermaid
flowchart LR
    Browser["Browser (Next.js frontend)"] -->|HTTPS / JSON| API["Express REST API (Node.js)"]
    API --> DB[("PostgreSQL")]
    API --> Storage[("File storage")]
```

## 2. Project Structure
- `frontend/`: Next.js application
- `backend/`: Express REST API
- `docs/`: architecture and test documentation

## 3. Architecture Decisions

### ADR-001: Monorepo
- **Decision:** Frontend and backend live in one repository.
- **Reason:** One place for code, issues, project board, documentation and CI.
- **Alternatives:** Two separate repositories (more overhead for a solo project).

### ADR-002: REST API with JSON
- **Decision:** Frontend and backend communicate through a REST API.
- **Reason:** Widely used standard, easy to test with Supertest and Postman.
- **Alternatives:** GraphQL (more complex, not needed for this scope).

### ADR-003: Authentication with JWT in an httpOnly cookie
- **Decision:** After login, the API issues a JWT stored in an httpOnly cookie.
- **Reason:** The cookie cannot be read by JavaScript, which reduces the risk of token theft through XSS.
- **Alternatives:** JWT in localStorage (vulnerable to XSS), server-side sessions (need session storage).

### ADR-004: PostgreSQL with Prisma
- **Decision:** Relational database accessed through the Prisma ORM.
- **Reason:** Users and documents have clear relations; Prisma provides type safety.
- **Alternatives:** MongoDB (less suitable for relational data).

### ADR-005: File storage
- **Status:** Open. To be decided in the milestone "Document Management (MVP)".

### ADR-006: Testing strategy
- **Decision:** Four test levels (unit, API, component, end-to-end), automated in CI.
- **Reason:** See `docs/test-plan.md`.

### ADR-007: Deployment
- **Decision:** Frontend on Vercel, backend on Render, database on Neon.
- **Reason:** Free tiers are sufficient for a portfolio project.
