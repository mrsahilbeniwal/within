const fs = require('fs');
const dir = 'C:/Users/sahil beniwal/.gemini/antigravity/brain/116c4a36-a521-44fe-b5e9-9ad82b5fa6e0/';
const files = [
  dir + '.system_generated/steps/263/output.txt',
  dir + '.system_generated/steps/264/output.txt',
  dir + '.system_generated/steps/265/output.txt'
];

async function run() {
  for (let i = 0; i < files.length; i++) {
    try {
      const text = fs.readFileSync(files[i], 'utf8');
      const match = text.match(/"downloadUrl":"(https:\/\/lh3\.googleusercontent\.com\/aida\/[^"]+)"/);
      if (match) {
        const url = match[1];
        const name = 'hero_option_' + (i + 1) + '.png';
        const res = await fetch(url);
        const buffer = await res.arrayBuffer();
        fs.writeFileSync(dir + name, Buffer.from(buffer));
        console.log('Saved ' + name);
      } else {
        console.log('No URL found in option ' + (i+1));
      }
    } catch(e) { console.error('Error on option ' + (i+1) + ': ' + e.message); }
  }
}
run();
