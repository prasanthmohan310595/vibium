const { browserSync } = require('vibium');
const { writeFileSync } = require('fs');

// This example uses the synchronous API for simpler code
function main() {
  let vibe;
  
  try {
    console.log('Launching browser (sync mode)...');
    vibe = browserSync.launch();
    
    console.log('Navigating to example.com...');
    vibe.go('https://example.com');
    
    console.log('Finding first link...');
    const link = vibe.find('a');
    
    console.log(`Link text: ${link.text()}`);
    console.log(`Link tag: ${link.info.tag}`);
    
    const box = link.boundingBox();
    console.log(`Position: x=${box.x}, y=${box.y}`);
    console.log(`Size: width=${box.width}, height=${box.height}`);
    
    console.log('Taking screenshot...');
    const screenshot = vibe.screenshot();
    writeFileSync('element-info.png', screenshot);
    console.log('Screenshot saved!');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    if (vibe) {
      vibe.quit();
    }
  }
}

main();
