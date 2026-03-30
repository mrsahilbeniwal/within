const fs = require('fs');
const cp = require('child_process');
const res = cp.execSync('node "C:/Users/sahil beniwal/.gemini/antigravity/get-shit-done/bin/gsd-tools.cjs" init phase-op 2').toString();
fs.writeFileSync('op_init_2_utf8.json', res);
console.log('Success');
