const { browser } = require('vibium');

describe('Screenshot Tests', () => {
  let vibe;

  beforeEach(async () => {
    vibe = await browser.launch({ headless: true });
  });

  afterEach(async () => {
    if (vibe) {
      try {
        await vibe.quit();
      } catch (error) {
        // Browser may have already closed, ignore
        console.log('Browser quit error (may be already closed):', error.message);
      }
      vibe = null;
      // Small delay to ensure port is released
      await global.delay(500);
    }

    // Clean up test screenshots
    const fs = require('fs').promises;
    const screenshotFiles = [
      'test-screenshot.png',
      'test-screenshot-1.png',
      'test-screenshot-2.png'
    ];
    
    for (const file of screenshotFiles) {
      try {
        await fs.unlink(file);
      } catch (error) {
        // File may not exist, ignore
      }
    }
  });

  test('should take a screenshot', async () => {
    try {
      await vibe.go('https://example.com');
      const screenshot = await vibe.screenshot();
      expect(screenshot).toBeDefined();
      expect(Buffer.isBuffer(screenshot)).toBe(true);
      expect(screenshot.length).toBeGreaterThan(0);
      
      // Save screenshot for verification (will be gitignored)
      const fs = require('fs').promises;
      await fs.writeFile('test-screenshot.png', screenshot);
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'take-screenshot-test');
      throw error;
    }
  }, 30000);

  test('should take multiple screenshots', async () => {
    try {
      await vibe.go('https://example.com');
      const screenshot1 = await vibe.screenshot();
      const screenshot2 = await vibe.screenshot();
      expect(screenshot1).toBeDefined();
      expect(screenshot2).toBeDefined();
      expect(Buffer.isBuffer(screenshot1)).toBe(true);
      expect(Buffer.isBuffer(screenshot2)).toBe(true);
      
      // Save screenshots for verification (will be gitignored)
      const fs = require('fs').promises;
      await fs.writeFile('test-screenshot-1.png', screenshot1);
      await fs.writeFile('test-screenshot-2.png', screenshot2);
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'multiple-screenshots-test');
      throw error;
    }
  }, 30000);
});
