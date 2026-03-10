# Playwright TypeScript API Automation Framework

API automation framework built using **Playwright** and **TypeScript**.

This project demonstrates automated API testing of the **Restful Booker** service using clean test structure, reusable test data, and realistic CRUD workflow scenarios.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- REST API testing

---

## Project Structure

```text
playwright-typescript-api
│
├── tests
│   ├── get-bookings.spec.ts
│   ├── get-booking-by-id.spec.ts
│   ├── create-booking.spec.ts
│   ├── update-booking.spec.ts
│   └── delete-booking.spec.ts
│
├── utils
│   └── test-data.ts
│
├── .github
│   └── workflows
│
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md

✅ Test Scenarios Covered
Get all bookings
Get booking by ID
Create a new booking
Update existing booking
Delete booking
Authentication with token
API chaining between requests

▶️ How to Run Tests
npm run test

Run Playwright UI mode:
npm run test:ui

Run type checking:
npm run type-check

📊 Reporting
After running tests, open the HTML report with:
npm run test:report