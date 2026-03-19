![Playwright](https://img.shields.io/badge/Playwright-Automation-green)
![TypeScript](https://img.shields.io/badge/TypeScript-Framework-blue)
![BDD](https://img.shields.io/badge/BDD-Cucumber-yellow)


# 🚀 Playwright + TypeScript + BDD Automation Framework

## 📌 Overview
This repository demonstrates a **scalable, enterprise-ready UI automation framework** built using:

- 🎭 Playwright
- 🟦 TypeScript
- 🥒 BDD (playwright-bdd)
- 📊 Allure Reporting

Designed for **freelancing, real-world client projects, and CI/CD pipelines**.

---

## 🧱 Framework Architecture
tests/
├── features/ # Gherkin feature files
├── stepDefinitions/ # Step definitions
├── pages/ # Page Object Model
├── fixtures/ # Custom fixtures (Playwright)
├── helper/ # Utility functions
├── config/ # Env loader
├── teardown/ # Allure report generation

---

## 🔥 Key Features

- ✅ BDD with Gherkin syntax
- ✅ Page Object Model (POM)
- ✅ PageFactory (Object Manager)
- ✅ Custom Fixtures (Playwright best practice)
- ✅ Multi-environment support (dev, sqa)
- ✅ Allure Reporting
- ✅ Environment-based config
- ✅ Scalable and reusable design

---

## 🌍 Environment Setup

Create `.env` file inside `env/`:

BASE_URL=https://www.saucedemo.com/

STANDARD_USERNAME=standard_user
STANDARD_PASSWORD=secret_sauce


---

## ▶️ How to Run Tests

### Install dependencies

npm install

### Generate BDD tests

npx bddgen

### Run tests

npm run test:dev

---

## 📊 Reporting

### View Playwright HTML report

npm run report

### View Allure report

npm run allureReport

---

## 🧪 Sample Scenario

Scenario: User login and validate landing page
Given User is logged in with "standard_user"
Then user should be on products page

---

## 💼 Freelancing Use Cases

This framework is suitable for:

- UI automation projects
- Regression testing
- E-commerce testing
- Enterprise web apps
- CI/CD pipeline integration

---

## 👨‍💻 Author

**Thirumurugan N**
Automation Engineer (C# + Playwright + BDD)

---
