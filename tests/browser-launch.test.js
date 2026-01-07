const { browser } = require('vibium');

describe('Browser Launch Tests', () => {
  let vibe;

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
  });

  test('should launch browser successfully', async () => {
    try {
      vibe = await browser.launch({ headless: true });
      expect(vibe).toBeDefined();
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'browser-launch-test');
      throw error;
    }
  }, 30000);

  test('should navigate to a URL', async () => {
    try {
      vibe = await browser.launch({ headless: true });
      await vibe.go('https://example.com');
      expect(vibe).toBeDefined();
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'navigate-url-test');
      throw error;
    }
  }, 30000);

  test('should find an element on the page', async () => {
    try {
      vibe = await browser.launch({ headless: true });
      await vibe.go('https://example.com');
      const element = await vibe.find('h1');
      expect(element).toBeDefined();
      expect(element.info).toBeDefined();
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'find-element-test');
      throw error;
    }
  }, 30000);
});
