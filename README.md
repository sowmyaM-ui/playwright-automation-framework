# 🎭 Playwright Automation Framework

A scalable test automation framework built with **Playwright** and **JavaScript**, using the **Page Object Model (POM)** design pattern for maintainable and reusable test code.

## 🚀 Features

- ✅ Page Object Model (POM) design pattern
- ✅ Cross-browser testing (Chromium, Firefox, WebKit)
- ✅ Parallel test execution
- ✅ HTML & JSON reporting
- ✅ Environment-based configuration
- ✅ CI/CD integration with GitHub Actions
- ✅ Screenshot & video capture on failure
- ✅ Data-driven testing support

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| Playwright | Browser automation |
| JavaScript/Node.js | Programming language |
| @playwright/test | Test runner & assertions |
| GitHub Actions | CI/CD pipeline |
| dotenv | Environment configuration |

## 📁 Project Structure

```
playwright-automation-framework/
├── tests/                      # Test spec files
│   ├── login.spec.js
│   ├── dashboard.spec.js
│   └── user-management.spec.js
├── pages/                      # Page Object classes
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── DashboardPage.js
│   └── UserManagementPage.js
├── utils/                      # Utility helpers
│   ├── test-data.js
│   └── helpers.js
├── .github/workflows/          # CI/CD pipeline
│   └── playwright.yml
├── .env.example
├── playwright.config.js
├── package.json
└── README.md
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/sowmyaM-ui/playwright-automation-framework.git
cd playwright-automation-framework
npm install
npx playwright install
```

### Environment Configuration

```bash
cp .env.example .env
# Update .env with your test environment URL
```

## 🏃 Running Tests

```bash
# Run all tests
npm test

# Run in headed mode (see browser)
npm run test:headed

# Run specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run specific test file
npx playwright test tests/login.spec.js

# View HTML report
npm run report
```

## 📊 Reports

- HTML Report: `playwright-report/index.html`
- JSON Results: `test-results/results.json`
- Screenshots: Captured on failure automatically

## 🔄 CI/CD

GitHub Actions workflow runs automatically on:
- Push to `main` branch
- Pull requests to `main` branch

## 👤 Author

**Sowmya Mathangi** - QA Automation Engineer

- GitHub: [@sowmyaM-ui](https://github.com/sowmyaM-ui)
- Email: sowmyamathangi3@gmail.com

## 📝 License

MIT License
