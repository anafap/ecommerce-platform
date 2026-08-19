# E-commerce Platform — Agent Guide

## Project goal

Build a production-ready e-commerce platform for Bahrain using:

- React + TypeScript for the web application
- Node.js + TypeScript for the API
- PostgreSQL for persistent data
- REST APIs initially, with room for future integrations

## Current milestone

Start with a working storefront: product listing, search, category filtering, product details, cart state, and a health check API. Add authentication, checkout, orders, payments, and administration in later milestones.

## Development conventions

- Keep frontend and backend in separate applications under `apps/`.
- Share reusable types and validation schemas under `packages/` when needed.
- Use strict TypeScript settings.
- Keep secrets in environment variables; never commit `.env` files.
- Build mobile-first, accessible interfaces.
- Use BHD for prices and prepare the UI for Arabic/English localization.
- Validate API input and return consistent error responses.
- Add tests for business logic and API routes as features are introduced.

## Git workflow

- Make small, meaningful commits at each completed milestone.
- Use imperative commit messages, for example: `Add initial storefront shell`.
- Verify the affected app before committing.
- Do not rewrite or discard existing user changes.

## Suggested milestones

1. Repository and application scaffolding
2. Storefront catalog and cart
3. Database schema and product management
4. Customer authentication and addresses
5. Checkout, orders, and payment gateway integration
6. Admin dashboard, testing, security, and deployment
