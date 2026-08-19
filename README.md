# Sprint 07: Multi-Step Onboarding Wizard 🚀

## 📌 Project Overview
A modern, 3-step onboarding wizard designed to acquire user data seamlessly without overwhelming them. This project demonstrates advanced form state management, real-time validation, and scalable architecture suitable for enterprise SaaS applications.

## ✨ Key Technical Implementations

### Phase 1: Core Architecture & State Lifting
* **UI Segmentation:** Divided a monolithic form into 3 logical views (Personal Info, Account Details, Review).
* **State Persistence:** Form state is lifted to a parent context ensuring user data is never lost during "Next" or "Back" transitions.

### Phase 2: UX Enhancements
* **Real-Time Validation:** Input fields validate dynamically onChange, rather than waiting for a submit event.
* **Conditional Logic:** Navigation controls are intelligently disabled if local field requirements are not met.
* **Visual Indicators:** Engineered a dynamic progress bar and a "Show/Hide" UX toggle for secure password entry.

### Phase 3: Stretch Goals (Library Migration)
* **react-hook-form:** Deprecated standard `useState` in favor of industry-standard form handling to prevent unnecessary re-renders.
* **Zod Schema:** Integrated type-safe, rigorous schema validation (`validation.js`) to guarantee payload integrity before submission.