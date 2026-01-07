const { browser } = require('vibium');

describe('Element Interaction Tests', () => {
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

  test('should click an element', async () => {
    try {
      await vibe.go('https://example.com');
      const link = await vibe.find('a');
      
      // Just verify we can click - clicking navigates away
      await link.click();
      
      // Small delay to let navigation start
      await global.delay(1000);
      
      expect(link).toBeDefined();
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'click-element-test');
      throw error;
    }
  }, 30000);

  test('should get element info', async () => {
    try {
      await vibe.go('https://example.com');
      const h1 = await vibe.find('h1');
      expect(h1.info).toBeDefined();
      expect(h1.info.tag).toBe('h1');
      expect(h1.info.text).toBeTruthy();
    } catch (error) {
      await global.captureScreenshotOnFailure(vibe, 'element-info-test');
      throw error;
    }
  }, 30000);
});
