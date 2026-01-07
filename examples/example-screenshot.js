const { browser } = require('vibium');
const { writeFile } = require('fs/promises');

async function main() {
  let vibe;
  
  try {
    console.log('Launching browser...');
    vibe = await browser.launch({ headless: false });
    
    console.log('Navigating to example.com...');
    await vibe.go('https://example.com');
    
    console.log('Taking screenshot...');
    const screenshot = await vibe.screenshot();
    
    await writeFile('screenshot.png', screenshot);
    console.log('Screenshot saved as screenshot.png');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    if (vibe) {
      await vibe.quit();
    }
  }
}

main();
