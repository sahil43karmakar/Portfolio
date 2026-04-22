const fs = require('fs');
console.log('Starting copy...');
try {
    const src = 'C:\\Users\\KIIT0001\\.gemini\\antigravity\\brain\\aa6aa239-ae34-4433-8490-ef829b26025c\\media__1776709073420.jpg';
    const dest = 'C:\\Users\\KIIT0001\\Desktop\\protfolio\\profile.jpg';
    fs.copyFileSync(src, dest);
    console.log('Copy successful!');
} catch (e) {
    console.log('Error:', e);
}
