const cp = require('child_process');
const fs = require('fs');
const res = cp.execSync('node "C:/Users/sahil beniwal/.gemini/antigravity/get-shit-done/bin/gsd-tools.cjs" init execute-phase 1');
fs.writeFileSync('exec_init_utf8.json', res, 'utf8');
console.log("Success");
