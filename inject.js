const fs = require('fs');
try {
    const imgPath = 'C:\\Users\\KIIT0001\\.gemini\\antigravity\\brain\\aa6aa239-ae34-4433-8490-ef829b26025c\\media__1776709073420.jpg';
    const htmlPath = 'C:\\Users\\KIIT0001\\Desktop\\protfolio\\index.html';

    const imgData = fs.readFileSync(imgPath, { encoding: 'base64' });
    const imgUri = `data:image/jpeg;base64,${imgData}`;

    let html = fs.readFileSync(htmlPath, 'utf8');
    html = html.replace(/src="profile[a-zA-Z0-9.\\]+"/g, `src="${imgUri}"`);
    fs.writeFileSync(htmlPath, html);
    console.log("BASE64 INJECTED");
} catch (e) {
    console.log("Error:", e);
}
