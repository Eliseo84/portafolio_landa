const fs = require("fs");
const path = require("path");

const required = [
  "public/index.html",
  "public/portfolio.html",
  "public/editor.html",
  "public/dashboard.html",
  "public/news.html",
  "public/assets/css/app.css",
  "public/assets/js/app.js",
  "public/assets/data/profile.json"
];

const missing = required.filter((file) => !fs.existsSync(path.join(__dirname, "..", file)));

if (missing.length) {
  console.error("Missing files:");
  missing.forEach((file) => console.error(`- ${file}`));
  process.exit(1);
}

console.log("All required app files are present.");
