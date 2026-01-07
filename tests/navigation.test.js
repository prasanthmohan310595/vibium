const { browser } = require('vibium');

describe('Navigation Tests', () => {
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
  });

  test('should navigate to example.com', async () => {
    try {
      await vibe.go('https://example.com');
      expect(vibe).toBeDefined();
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'navigate-example-test');
      throw error;
    }
  }, 30000);

  test('should find link on example.com', async () => {
    try {
      await vibe.go('https://example.com');
      const link = await vibe.find('a');
      expect(link).toBeDefined();
      expect(link.info.tag).toBe('a');
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'find-link-test');
      throw error;
    }
  }, 30000);

  test('should get link text', async () => {
    try {
      await vibe.go('https://example.com');
      const link = await vibe.find('a');
      const text = link.info.text;
      expect(text).toBeTruthy();
      expect(typeof text).toBe('string');
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'link-text-test');
      throw error;
    }
  }, 30000);
});
