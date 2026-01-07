const { browser } = require('vibium');

async function main() {
  let vibe;
  
  try {
    console.log('Launching browser...');
    vibe = await browser.launch({ headless: false });
    
    console.log('Navigating to Google...');
    await vibe.go('https://www.google.com');
    
    console.log('Finding search box...');
    const searchBox = await vibe.find('textarea[name="q"]');
    
    console.log('Typing search query...');
    await searchBox.type('Vibium browser automation');
    
    console.log('Finding search button...');
    const searchButton = await vibe.find('input[name="btnK"]');
    
    console.log('Clicking search button...');
    await searchButton.click();
    
    // Wait to see results
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    console.log('Search completed!');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    if (vibe) {
      await vibe.quit();
    }
  }
}

main();
