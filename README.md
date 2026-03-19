# 🚀 Playwright + TypeScript + BDD Automation Framework

[![CI](https://github.com/thirumurugan-qa/playwright-ts-bdd-automation-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/thirumurugan-qa/playwright-ts-bdd-automation-framework/actions)

![Playwright](https://img.shields.io/badge/Playwright-Automation-green)
![TypeScript](https://img.shields.io/badge/TypeScript-Framework-blue)
![BDD](https://img.shields.io/badge/BDD-playwright--bdd-yellow)
![Status](https://img.shields.io/badge/Status-Production--Ready-brightgreen)

---

## 💼 Real-World Use Case

This framework automates **end-to-end testing for modern web applications**, including:

- 🛒 E-commerce workflows (Login → Cart → Checkout)
- 🔐 Role-based authentication
- 📦 Order validation and confirmation
- 🔄 Regression and smoke testing

✔ Reduces manual effort  
✔ Improves release confidence  
✔ Supports CI/CD pipelines

---

## 🧱 Architecture

Feature Files (Gherkin)
↓
Step Definitions (BDD)
↓
PageFactory (Object Manager)
↓
Page Objects (POM)
↓
Playwright Engine

---

## 🔥 Key Features

- ✅ BDD with Gherkin (playwright-bdd)
- ✅ Page Object Model (POM)
- ✅ PageFactory design pattern
- ✅ Custom Fixtures (Playwright best practice)
- ✅ Multi-environment support (dev/sqa)
- ✅ Allure Reporting + HTML Reports
- ✅ Scalable & reusable framework
- ✅ Clean and maintainable code

---

## 🧪 End-to-End Test Scenario

Scenario: User completes checkout flow

Given User is logged in
When User adds product to cart
And User completes checkout
Then Order should be successful

---

## 📊 Test Execution Reports

### ▶️ Playwright HTML Report

![Playwright Report](./screenshots/playwright-report.png)

---

### 📈 Allure Report

![Allure Report](./screenshots/allure-report.png)

---

### 🖥️ Test Execution

![Execution](./screenshots/test-run.png)

---

## 🌍 Environment Configuration

Located in:
env/.env.dev
Example:

BASE_URL=https://www.saucedemo.com/

STANDARD_USERNAME=standard_user
STANDARD_PASSWORD=secret_sauce

---

## ▶️ How to Run Tests

### 1️⃣ Install dependencies

npm install

### 2️⃣ Generate BDD tests

npx bddgen

### 3️⃣ Run tests

npm run test:dev

---

## 📊 View Reports

### Playwright HTML Report

npm run report

### Allure Report

npm run allureReport

---

## 🏷️ Tags Strategy

- `@smoke` → Critical tests
- `@regression` → Full test suite
- `@checkout` → Business flow

---

## 💡 Why This Framework?

- Designed for **real-world automation projects**
- Supports **scalable test architecture**
- Easy maintenance using **Page Object Model**
- BDD improves collaboration between QA & Business
- Ready for **CI/CD integration**

---

## ⚙️ Tech Stack

- 🎭 Playwright
- 🟦 TypeScript
- 🥒 playwright-bdd
- 📊 Allure Reporting
- ⚙️ Node.js

---

## 💼 Services I Offer

- UI Automation (Playwright, Selenium)
- API Testing
- BDD Framework Design
- CI/CD Integration
- Test Strategy Consulting

---

## 👨‍💻 Author

**Thirumurugan N**  
Automation Engineer | Playwright | C# | BDD Specialist

---
