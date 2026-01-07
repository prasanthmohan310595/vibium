const { browser } = require('vibium');

async function main() {
  let vibe;
  
  try {
    // Launch the browser
    console.log('Launching browser...');
    vibe = await browser.launch({ headless: false });
    
    // Navigate to example.com
    console.log('Navigating to example.com...');
    await vibe.go('https://example.com');
    
    // Find and click the first link
    console.log('Looking for the first link...');
    const firstLink = await vibe.find('a');
    
    console.log(`Found link: ${firstLink.info.text}`);
    console.log('Clicking the first link...');
    await firstLink.click();
    
    console.log('Successfully clicked the first link!');
    
    // Wait to see the result
    await new Promise(resolve => setTimeout(resolve, 3000));
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    // Close the browser
    if (vibe) {
      await vibe.quit();
    }
  }
}

main();
