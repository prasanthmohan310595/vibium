[![MseeP.ai Security Assessment Badge](https://mseep.net/pr/prasanthmohan310595-vibium-badge.png)](https://mseep.ai/app/prasanthmohan310595-vibium)

# Vibium Browser Automation - Complete Documentation

> **Last Updated:** January 7, 2026  
> **Version:** 1.0.0  
> **Author:** Prasanth

---

## Table of Contents
1. [Overview](#overview)
2. [Quick Start](#quick-start)
3. [Usage Modes](#usage-modes)
4. [Testing](#testing)
5. [CI/CD & GitHub Actions](#cicd--github-actions)
6. [MCP Server Setup](#mcp-server-setup)
7. [Available Scripts](#available-scripts)
8. [Project Structure](#project-structure)
9. [Troubleshooting](#troubleshooting)

---

## Overview

Vibium is a browser automation framework with three powerful modes of operation:
- **MCP Server Mode**: Control browsers through AI assistants (Claude Desktop)
- **Direct Scripting**: Write and run Node.js automation scripts
- **Interactive Mode**: Command-line interface for learning and experimentation

### Key Features
✅ Browser launch and control  
✅ Element finding and interaction  
✅ Screenshot capture  
✅ Synchronous and asynchronous APIs  
✅ MCP (Model Context Protocol) integration  
✅ Comprehensive test suite with Jest  
✅ GitHub Actions CI/CD pipelines  
✅ Lightweight HTML test reporting with screenshots  

---

## Quick Start

### Installation
```bash
# Install dependencies
npm install

# Run tests
npm test

# Run example script
npm run example

# Start interactive mode
npm run prompt
```

### Your First Script
```javascript
const { browser } = require('vibium');

async function main() {
  const vibe = await browser.launch({ headless: false });
  await vibe.go('https://example.com');
  const link = await vibe.find('a');
  await link.click();
  await vibe.quit();
}

main();
```

---

## Usage Modes

### 1. MCP Server Mode (For AI Assistants)

**Best for:** Natural language control through Claude Desktop

#### Setup
Add to `%APPDATA%\Claude\claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "vibium": {
      "command": "npx",
      "args": ["vibium"],
      "cwd": "d:\\backup\\GIT_REPO\\vibium"
    }
  }
}
```

Restart Claude Desktop, then use natural language:
- "Open example.com and click the first link"
- "Search Google for Vibium and take a screenshot"
- "Navigate to GitHub and find the search button"

---

### 2. Direct Scripting Mode

**Best for:** Automated tasks, testing, CI/CD pipelines

#### Available Example Scripts
```bash
npm run example              # Click first link on example.com
npm run example:screenshot   # Take screenshot
npm run example:search       # Google search automation
npm run example:sync         # Synchronous API demo
```

---

### 3. Interactive Mode

**Best for:** Learning, experimentation, script generation

```bash
npm run prompt
```

**Interactive Commands:**
```
vibium> launch              # Launch browser
vibium> go https://example.com  # Navigate
vibium> find a              # Find element
vibium> click a             # Click element
vibium> screenshot          # Take screenshot
vibium> generate            # Generate script from history
vibium> quit                # Exit
```

---

## Testing

### Test Suite Overview
- **Total Tests:** 11 tests across 4 files
- **Framework:** Jest
- **Coverage:** Browser launch, navigation, interactions, screenshots
- **Reporting:** Lightweight HTML reports with screenshots on failure

### Running Tests

```bash
# Run all tests
npm test

# Run in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run with verbose output
npm run test:verbose

# View test report (opens HTML report in browser)
npm run test:report
```

### Test Structure
```
tests/
├── browser-launch.test.js      # Browser initialization (3 tests)
├── navigation.test.js          # Page navigation (3 tests)
├── element-interaction.test.js # Element interactions (3 tests)
├── screenshot.test.js          # Screenshot capture (2 tests)
└── setup.js                    # Global configuration
```

### Test Reports

**Features:**
- Lightweight HTML test reports
- Screenshots for failed tests (saved to `test-screenshots/`)
- Test execution details
- Simple, fast report generation

**View Reports:**
```bash
npm run test:report  # Opens test-report.html in browser
```

Screenshots are automatically captured on test failures and saved to the `test-screenshots/` directory.

---

## CI/CD & GitHub Actions

### Workflows

#### 1. PR Tests (`pr-tests.yml`)
**Trigger:** Pull request to main/develop  
**Features:**
- Smart test detection (runs only changed tests)
- Tests on Node.js 18.x and 20.x
- Uploads HTML test reports and screenshots

#### 2. Post-Merge Tests (`post-merge-tests.yml`)
**Trigger:** After PR merge  
**Features:**
- Runs complete test suite
- Generates coverage and HTML test reports
- 30-day artifact retention

---

## MCP Server Setup

### Configuration
**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "vibium": {
      "command": "npx",
      "args": ["vibium"],
      "cwd": "d:\\backup\\GIT_REPO\\vibium"
    }
  }
}
```

---

## Available Scripts

### Test Scripts
```bash
npm test                 # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # With coverage
npm run test:allure      # Generate Allure report
npm run allure:serve     # View Allure report
```

### Example Scripts
```bash
npm run example              # Click first link
npm run example:screenshot   # Take screenshot
npm run example:search       # Google search
npm run example:sync         # Sync API demo
```

### Utility Scripts
```bash
npm run prompt       # Interactive mode
npm run mcp          # Start MCP server
```

---

## Project Structure

```
vibium/
├── .github/workflows/        # CI/CD pipelines
├── examples/                 # Example scripts
├── tests/                    # Test suite
├── allure-results/           # Test results (generated)
├── allure-report/            # HTML reports (generated)
├── jest.config.js            # Jest configuration
├── allure.config.js          # Allure configuration
└── package.json              # Dependencies & scripts
```

---

## Troubleshooting

### Tests Failing Locally
```bash
npm install              # Ensure dependencies installed
npm run test:verbose     # Run verbose tests
npx jest --clearCache    # Clear Jest cache
```

### Browser Launch Issues
Check if Chromium is installed:
```bash
ls node_modules/vibium
```

### Timeout Errors
Increase timeout in test:
```javascript
test('my test', async () => {
  // test code
}, 60000); // 60 second timeout
```

---

## Resources

- **Vibium**: https://vibium.com
- **Jest**: https://jestjs.io/
- **Allure**: https://docs.qameta.io/allure/
- **GitHub Actions**: https://docs.github.com/actions

---

## License

ISC

---

**Status:** ✅ Production Ready  
**Test Coverage:** 11 tests  
**CI/CD:** 3 automated workflows  
**Reporting:** Allure with screenshots
