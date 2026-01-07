// Global test setup
beforeAll(() => {
  console.log('Starting Vibium test suite...');
});

afterAll(() => {
  console.log('Vibium test suite completed.');
});

// Increase timeout for all tests
jest.setTimeout(30000);

// Add delay helper to prevent port conflicts
global.delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Global error handler for screenshots
global.captureScreenshotOnFailure = async (vibe, testName) => {
  if (vibe) {
    try {
      const screenshot = await vibe.screenshot();
      const fs = require('fs').promises;
      const path = require('path');
      
      // Create test-screenshots directory if it doesn't exist
      const screenshotDir = path.join(process.cwd(), 'test-screenshots');
      await fs.mkdir(screenshotDir, { recursive: true });
      
      const screenshotPath = path.join(screenshotDir, `${testName}-${Date.now()}.png`);
      await fs.writeFile(screenshotPath, screenshot);
      
      console.log(`Screenshot saved: ${screenshotPath}`);
      return screenshotPath;
    } catch (error) {
      console.error('Failed to capture screenshot:', error.message);
    }
  }
};
