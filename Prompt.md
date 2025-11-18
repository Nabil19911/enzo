# AI Collaboration Challenge - Bulk Operations Feature

## Feature Request
Add a bulk operations feature that allows users to select multiple products and perform batch actions (price updates, category changes, deletion) with confirmation dialogs and undo functionality.

## 1. AI Tool Selection

**Which AI tool would you choose and why?**

ChatGpt

## 2. Comprehensive Prompt

**Write your complete prompt including context about the codebase architecture and any constraints:**

Context:
We have an e-commerce admin dashboard built with React + Next.js for the frontend and NestJS for the backend. Products are stored in a PostgreSQL database. Current product management allows single-item edits but lacks bulk operations.

Feature Goal:
Implement a bulk operations feature that allows users to select multiple products from the product list and perform batch actions:
Update price
Change category
Delete products

Requirements:
The frontend should support multi-select with checkboxes and an action dropdown.
Each action should display a confirmation dialog before execution.
Actions should be reversible via an undo feature for a short duration (e.g., 10 seconds).
Backend APIs should handle bulk updates efficiently, ensuring transactional integrity.
Error handling: Partial failures should roll back all changes and show a user-friendly message.
UI should remain responsive and scalable even with large product lists.

Constraints:
Use React functional components and hooks; follow current project architecture.
Use TypeScript throughout.
Maintain consistency with existing design system and API patterns.
Ensure accessibility for all UI elements.

Request:
Generate a detailed implementation plan, including:
Frontend components and state management strategy.
Backend API endpoints and service layer logic.
Database transaction strategy for bulk updates/deletes.
Undo mechanism implementation approach.
Example code snippets for frontend and backend.

## 3. Collaboration Approach

**How would you iterate and collaborate with the AI tool to implement this feature?**

Phase 1 – Planning:
Ask ChatGPT to draft the feature design and architecture.
Validate the plan against current frontend and backend patterns.

Phase 2 – Frontend Prototyping:
Generate React components for bulk selection and action menus.
Iterate on UI/UX with ChatGPT to ensure accessibility, confirmation dialogs, and undo interactions.

Phase 3 – Backend Development:
Define REST endpoints in NestJS for bulk operations.
Review transactional handling and error responses.
Optimize queries for performance with large datasets.

Phase 4 – Integration:
Connect frontend components to backend endpoints.
Test partial failure cases and undo functionality.

Phase 5 – QA & Refinement:
Use ChatGPT to suggest unit and integration test cases.
Iterate on edge cases and user feedback to refine feature.

Phase 6 – Documentation:
Generate clear developer and user documentation for bulk operations.