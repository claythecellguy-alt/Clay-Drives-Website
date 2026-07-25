# Clay Drives 2.0

Requirements: Node.js 18 or newer.

Recommended Windows workflow:
1. Extract the ZIP completely.
2. Open the extracted Clay-Drives-2.0-Genuine-Fixed folder.
3. Double-click deploy-windows.bat.
4. The script installs pinned compatible dependencies, runs a production build, verifies dist/index.html, and only then opens Vercel.

Manual commands:
npm install --no-audit --no-fund
npm run build
npx vercel
