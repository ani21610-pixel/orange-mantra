# Reconsyde Playwright Automation

## Overview

This project automates the Reconsyde application flow using Playwright.

### Automated Flow

* Login to Reconsyde application
* Manual OTP entry support(Manual OTP entry support can also be integrated into the automation framework when required.)
* Navigate to Setups
* Add Connection Adaptor
* Configure adaptor details
* Upload CSV file
* Continue workflow execution
* Capture screenshots

---

# Tech Stack

* Playwright
* JavaScript
* Node.js

---

# Project Structure

```text
orangemantra/
│
├── tests/
│   └── reconsyde.spec.js
│
├── test-data/
│   └── transactions_large.csv
│
├── screenshots/
│
├── .env
├── playwright.config.js
├── package.json
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

## Install Dependencies

```bash
npm install
```

## Install Playwright Browsers

```bash
npx playwright install
```

---

# Environment Variables

Create a `.env` file in the project root.

```env
APP_USERNAME=your_email
APP_PASSWORD=your_password
```

---

# Run Test

```bash
npx playwright test
```

---

# Features

* Manual OTP handling
* CSV upload automation
* Screenshot capture
* Headed browser execution
* Extended timeout support
* Stable Playwright locators

---

# Screenshots

Screenshots generated:

* after-login.png
* final-page.png

---

# Notes

* Enter OTP manually within 30 seconds during execution.
* OTP-based authentication can also be automated using session handling, authentication state reuse, or secure bypass mechanisms wherever     permitted.
* Ensure CSV file exists inside `test-data/` folder.
* Browser runs in headed mode for visibility.

---
