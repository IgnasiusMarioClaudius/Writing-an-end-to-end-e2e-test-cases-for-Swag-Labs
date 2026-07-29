# E2E UI Automation: Catching Real-World Bugs

Welcome to my UI automation portfolio! 👋 

This project isn't just about writing "happy path" tests. It's a complete End-to-End (E2E) testing suite built with **Playwright** and integrated with **Sentry** to demonstrate how we can actively hunt, capture, and report real-world application bugs in real-time. 

I used the [Swag Labs (SauceDemo)](https://www.saucedemo.com/) application as my playground to test various user personas, from normal buyers to users experiencing severe system glitches.

---

## Why This Project Stands Out

I built this framework with real-world QA challenges in mind:
*   **Structured for Growth:** I used the **Page Object Model (POM)** design pattern. All UI locators and actions are centralized, meaning if the UI changes tomorrow, we only update one file, not the entire test suite.
*   **Real-Time Bug Tracking:** When a test fails, it doesn't just die in the terminal. It sends a detailed report directly to a **Sentry dashboard**, simulating a production-grade monitoring environment.
*   **Performance Matters:** I added custom SLA (Strict Level Agreement) timers. If a page takes more than 2 seconds to load, the test fails and reports a performance violation.
*   **Fail-Fast Mentality:** The tests are designed to aggressively look for missing UI elements, broken JavaScript dialogs, and inconsistent data.

---

## Tech Stack

*   **Framework:** [Playwright](https://playwright.dev/) (Node.js)
*   **Error Monitoring:** [Sentry](https://sentry.io/)
*   **Design Pattern:** Page Object Model (POM)
*   **CI/CD:** GitHub Actions

---

## The Test Scenarios

I designed **6 specific scenarios** based on all the user personas provided by SauceDemo to cover all bases (Positive, Negative, Visual, and Performance testing):

1.  **The Happy Path (`standard-user.spec.js`)**
    Verifies that a normal user can seamlessly log in, add items to the cart, and complete the checkout process without any friction.
2.  **The Security Check (`locked-out-user.spec.js`)**
    A negative test to ensure the system properly rejects blocked accounts and prevents them from accessing the inventory page.
3.  **The Bug Hunter (`problem-user.spec.js`)**
    Tests a user persona that encounters functional bugs. This script intentionally triggers and catches broken sorting dropdowns and un-submittable checkout forms.
4.  **The Speed Test (`performance-glitch-user.spec.js`)**
    Measures the login rendering time. If the login takes longer than the 2000ms threshold, it immediately throws an SLA violation error.
5.  **The Unhandled Error (`error-user.spec.js`)**
    Simulates a deeply broken user session. This script is designed to catch unexpected JavaScript alert dialogs and assert against completely missing UI components (like empty product descriptions).
6.  **The Visual & Data Check (`visual-user.spec.js`)**
    Ensures that product images load correctly (no broken/404 image links) and verifies that the price displayed in the catalog accurately matches the price on the product detail page.

---

## How to Run This Project Locally

If you'd like to run these tests on your machine, follow these simple steps:

**1. Clone the repository**

```bash
git clone [https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git)
cd YOUR_REPOSITORY_NAME

```

**2. Install dependencies**

```bash
npm install

```

**3. Setup Sentry (Optional but recommended)**
Create a `.env` file in the root directory and add your Sentry DSN to see the error reporting in action:

```env
SENTRY_DSN=your_sentry_dsn_url_here

```

**4. Let's run the tests!**

* To run tests in the background (Headless):
```bash
npx playwright test

```


* To watch the robot do its job (UI Mode):
```bash
npx playwright test --ui

```



---

*Thanks for dropping by! Feel free to explore the code, especially the `pages/` and `tests/` directories to see how the POM architecture is implemented.*

```

