# Quick Command Reference

## 🧪 Testing Commands

```bash
# Basic Testing
npm test                    # Run all tests
npm run test:watch          # Watch mode
npm run test:verbose        # Detailed output
npm run test:coverage       # Generate coverage
npm run test:report         # View HTML test report in browser

# Additional Test Options
npm run test:changed        # Run only changed tests
npm run test:all            # Run all tests (explicit)
```

## 📊 Test Reporting Workflow

```bash
# Standard workflow:
1. npm test                 # Run tests (generates HTML report)
2. npm run test:report      # View report in browser

# Report location:
# test-report/test-report.html

# Screenshots on failure:
# test-screenshots/*.png
```

## 🎯 Example Scripts

```bash
npm run example              # Click first link
npm run example:screenshot   # Take screenshot  
npm run example:search       # Google search
npm run example:sync         # Sync API demo
```

## 📁 Project Status

**Documentation:** 3 files (README.md, CHANGELOG.md, COMMANDS.md)  
**Examples:** 4 example scripts in examples/ folder  
**Tests:** 11 tests (10 passing, 1 skipped) with HTML reporting  
**CI/CD:** 2 GitHub Actions workflows

## ✨ What's New

✅ Lightweight HTML test reporting with screenshots  
✅ Renamed scripts/ folder to examples/  
✅ Consolidated documentation (8 files → 3)  
✅ Cleaned up unused scripts  
✅ Screenshots properly gitignored  
✅ CI/CD generates HTML test reports  
✅ Automatic screenshot cleanup after tests

## 🔧 Troubleshooting

```bash
# Tests failing?
npm run test:verbose

# Report not generating?
npm install
npm test
npm run test:report

# Check dependencies
npm list jest jest-html-reporters

# Clean up test artifacts
Remove-Item -Recurse -Force test-report, test-screenshots
```
