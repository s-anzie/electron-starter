const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "out");

function walkAndFixHTML(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walkAndFixHTML(fullPath);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      let content = fs.readFileSync(fullPath, "utf-8");

      content = content.replace(/(["'])\/src\/(.*?)\/\1/g, (_match, quote, pathPart) => {
        return `${quote}/${pathPart}/index.html${quote}`;
      });

      fs.writeFileSync(fullPath, content, "utf-8");
      console.log(`✅ Corrigé : ${fullPath}`);
    }
  }
}

walkAndFixHTML(outDir);
